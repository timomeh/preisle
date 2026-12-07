export function StoreBadge({ store }: { store: string }) {
  const badge =
    'rounded-sm px-1.5 py-0.5 text-[clamp(10px,1vw,13px)] leading-tight'

  if (store === 'REWE') {
    return <span className={`${badge} bg-red-600 text-white`}>{store}</span>
  }
  if (store === 'ALDI SÜD') {
    return <span className={`${badge} bg-blue-950 text-white`}>{store}</span>
  }
  if (store === 'ALDI Nord') {
    return <span className={`${badge} bg-sky-300 text-blue-950`}>{store}</span>
  }
  if (store === 'Netto') {
    return (
      <span className={`${badge} bg-yellow-300 text-red-600`}>{store}</span>
    )
  }
  if (store === 'EDEKA') {
    return (
      <span className={`${badge} bg-yellow-300 text-blue-800`}>{store}</span>
    )
  }
  if (store === 'METRO') {
    return (
      <span className={`${badge} bg-blue-800 text-yellow-300`}>{store}</span>
    )
  }
  if (store === 'Knuspr') {
    return (
      <span className={`${badge} bg-orange-200 text-stone-800`}>{store}</span>
    )
  }
  if (store === 'Alnatura') {
    return <span className={`${badge} bg-lime-400 text-black`}>{store}</span>
  }
  if (store === 'dm') {
    return <span className={`${badge} bg-white text-blue-800`}>{store}</span>
  }
  if (store === 'Rossmann') {
    return <span className={`${badge} bg-white text-red-600`}>{store}</span>
  }
  if (store === 'Picnic') {
    return <span className={`${badge} bg-red-700 text-white`}>{store}</span>
  }
  if (store === 'flaschenpost') {
    return <span className={`${badge} bg-[#82BE3D] text-white`}>{store}</span>
  }
  if (store === 'Globus') {
    return (
      <span className={`${badge} bg-[#FFA400] text-[#01622C]`}>GLOBUS</span>
    )
  }
  if (store === 'LIDL') {
    return (
      <span className={`${badge} bg-yellow-300 text-blue-800`}>
        L<span className="text-red-600">i</span>DL
      </span>
    )
  }
  if (store === 'Kaufland') {
    return (
      <span className={`${badge} border border-red-600 bg-white text-red-600`}>
        {store}
      </span>
    )
  }
  if (store === 'PENNY') {
    return (
      <span className={`${badge} bg-red-600 text-white`}>
        PENNY<span className="text-yellow-300">.</span>
      </span>
    )
  }
  return <span className={`${badge} bg-stone-200 text-stone-800`}>{store}</span>
}
