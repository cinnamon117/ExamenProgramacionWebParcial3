import { useEffect, useState } from 'react'
import { Spinner } from '../../../components/atoms/Spinner'
import { getOffers } from '../services/offers.service'
import type { Offer } from '../types'

export function OffersSection() {
  const [offers, setOffers] = useState<Offer[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    let ignoreResult = false

    async function loadOffers() {
      try {
        const data = await getOffers()

        if (!ignoreResult) {
          setOffers(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false)
        }
      }
    }

    void loadOffers()
    return () => {
      ignoreResult = true
    }
  }, [])

  return (
    <section aria-labelledby="offers-title" className="mt-12">
      <h2 id="offers-title" className="mb-6 text-2xl font-bold tracking-tight">Cupones disponibles</h2>

      {isLoading && <Spinner label="Cargando cupones…" />}
      {!isLoading && hasError && (
        <p role="alert" className="text-red-700">No se pudieron cargar los cupones.</p>
      )}
      {!isLoading && !hasError && (
        offers.length > 0
          ? (
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {offers.map((offer) => (
                <li key={offer.id} className="rounded-xl border border-stone-200 bg-white p-4">
                  <h3 className="break-words text-lg font-semibold">{offer.name}</h3>
                  <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-stone-100 pt-3 text-sm">
                    <div>
                      <dt className="text-slate-600">Código</dt>
                      <dd className="font-mono font-semibold">{offer.code}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-600">Descuento</dt>
                      <dd className="font-semibold text-teal-900">{offer.discountPercentage}%</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
          )
          : <p role="status">No hay cupones disponibles</p>
      )}
    </section>
  )
}
