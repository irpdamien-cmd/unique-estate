"""Build the GeoWeb orthophoto tiles for Kigali from Copernicus Sentinel-2.

Source: Sentinel-2 Level-2A on the AWS Open Data registry, found through the
free Earth Search STAC catalogue (https://earth-search.aws.element84.com/v1).
Copernicus Sentinel data is free for any use, commercial use included, with
attribution ("Contains modified Copernicus Sentinel data <year>").

The script picks the clearest images of the last N days, masks clouds with the
scene classification layer, fills each map tile from the clearest image first,
and writes standard web-map tiles:  <out>/<z>/<x>/<y>.jpg  plus manifest.json.

Run every three months (see .github/workflows/orthophoto.yml):
    pip install -r scripts/requirements.txt
    python scripts/fetch_orthophoto.py --out frontend/tiles
"""
import argparse, datetime as dt, io, json, math, os, sys

import mercantile
import numpy as np
from PIL import Image
from pystac_client import Client
import rasterio
from rasterio.enums import Resampling
from rasterio.vrt import WarpedVRT
from rasterio.transform import from_bounds as from_bounds_transform
from rasterio.warp import transform_bounds

STAC = "https://earth-search.aws.element84.com/v1"
COLLECTION = "sentinel-2-l2a"
# Kigali city, west/south/east/north in degrees
BBOX = (29.98, -2.06, 30.20, -1.88)
# Scene classification classes to drop: no data, saturated, cloud shadow, cloud medium/high, cirrus
BAD_SCL = {0, 1, 3, 8, 9, 10}
TILE = 256


def search(days, max_cloud, limit):
    end = dt.datetime.now(dt.timezone.utc)
    start = end - dt.timedelta(days=days)
    cat = Client.open(STAC)
    res = cat.search(collections=[COLLECTION], bbox=BBOX,
                     datetime=f"{start:%Y-%m-%dT%H:%M:%SZ}/{end:%Y-%m-%dT%H:%M:%SZ}",
                     query={"eo:cloud_cover": {"lt": max_cloud}}, max_items=200)
    items = sorted(res.items(), key=lambda i: i.properties.get("eo:cloud_cover", 100))
    return items[:limit]


def read_tile(src_url, t, resampling, size=TILE, indexes=None):
    """Warp one web-mercator tile out of a cloud-optimised GeoTIFF; None if it does not overlap."""
    b = mercantile.xy_bounds(t)
    with rasterio.open(src_url) as src:
        l, bt, r, tp = transform_bounds(src.crs, "EPSG:3857", *src.bounds)
        if b.right <= l or b.left >= r or b.top <= bt or b.bottom >= tp:
            return None
        tf = from_bounds_transform(b.left, b.bottom, b.right, b.top, size, size)
        with WarpedVRT(src, crs="EPSG:3857", transform=tf, width=size, height=size,
                       resampling=resampling, src_nodata=0, nodata=0) as vrt:
            return vrt.read(indexes=indexes)


def build(items, out, zmin, zmax, quality):
    tiles = [t for z in range(zmin, zmax + 1) for t in mercantile.tiles(*BBOX, zooms=z)]
    print(f"{len(items)} images, {len(tiles)} tiles", flush=True)
    for n, t in enumerate(tiles, 1):
        rgb = np.zeros((3, TILE, TILE), np.uint8)
        filled = np.zeros((TILE, TILE), bool)
        for it in items:
            vis = it.assets.get("visual")
            scl = it.assets.get("scl")
            if not vis:
                continue
            img = read_tile(vis.href, t, Resampling.bilinear, indexes=[1, 2, 3])
            if img is None:
                continue
            ok = img.sum(axis=0) > 0
            if scl is not None:
                cls = read_tile(scl.href, t, Resampling.nearest, indexes=[1])
                if cls is not None:
                    ok &= ~np.isin(cls[0], list(BAD_SCL))
            take = ok & ~filled
            rgb[:, take] = img[:, take]
            filled |= take
            if filled.all():
                break
        path = os.path.join(out, str(t.z), str(t.x))
        os.makedirs(path, exist_ok=True)
        Image.fromarray(np.transpose(rgb, (1, 2, 0))).save(os.path.join(path, f"{t.y}.jpg"), quality=quality)
        if n % 50 == 0:
            print(f"  {n}/{len(tiles)}", flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="frontend/tiles")
    ap.add_argument("--days", type=int, default=90, help="look back this many days (one quarter)")
    ap.add_argument("--max-cloud", type=float, default=40)
    ap.add_argument("--images", type=int, default=6, help="clearest images to composite")
    ap.add_argument("--zmin", type=int, default=11)
    ap.add_argument("--zmax", type=int, default=15)
    ap.add_argument("--quality", type=int, default=78)
    a = ap.parse_args()

    items = search(a.days, a.max_cloud, a.images)
    if not items and a.days < 365:
        print("No clear images in the window; widening to 365 days", flush=True)
        items = search(365, a.max_cloud, a.images)
    if not items:
        sys.exit("No Sentinel-2 images found for Kigali")
    dates = sorted(i.datetime.date().isoformat() for i in items)
    build(items, a.out, a.zmin, a.zmax, a.quality)
    years = sorted({d[:4] for d in dates})
    manifest = {
        "source": "Copernicus Sentinel-2 L2A via Earth Search (AWS Open Data)",
        "attribution": f"Contains modified Copernicus Sentinel data {'–'.join([years[0], years[-1]]) if len(years) > 1 else years[0]}",
        "date": dates[0] if dates[0] == dates[-1] else f"{dates[0]} to {dates[-1]}",
        "built": dt.date.today().isoformat(),
        "bounds": [[BBOX[1], BBOX[0]], [BBOX[3], BBOX[2]]],
        "focusBounds": [[-2.01, 30.03], [-1.90, 30.15]],
        "minZoom": a.zmin, "maxZoom": a.zmax,
        "scenes": [i.id for i in items],
    }
    with open(os.path.join(a.out, "manifest.json"), "w") as f:
        json.dump(manifest, f, indent=1)
    print("Done:", manifest["date"])


if __name__ == "__main__":
    main()
