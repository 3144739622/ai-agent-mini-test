export const getTwoPointDistance = (
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number,
): number => {
    const PI = Math.PI
    const EARTH_RADIUS = 6378137.0

    function getRad(d: number) {
        return (d * PI) / 180.0
    }

    const f = getRad((lat1 + lat2) / 2)
    const g = getRad((lat1 - lat2) / 2)
    const l = getRad((lng1 - lng2) / 2)
    let sg = Math.sin(g)
    let sl = Math.sin(l)
    let sf = Math.sin(f)

    const a = EARTH_RADIUS
    const fl = 1 / 298.257

    sg = sg * sg
    sl = sl * sl
    sf = sf * sf

    const s = sg * (1 - sl) + (1 - sf) * sl
    const c = (1 - sg) * (1 - sl) + sf * sl

    const w = Math.atan(Math.sqrt(s / c))
    const r = Math.sqrt(s * c) / w
    const d = 2 * w * a
    const h1 = (3 * r - 1) / 2 / c
    const h2 = (3 * r + 1) / 2 / s

    return d * (1 + fl * (h1 * sf * (1 - sg) - h2 * (1 - sf) * sg))
}
