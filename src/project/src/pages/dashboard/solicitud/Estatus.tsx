import { Text } from "components/Text"

export const Estatus = () => {
    return (
        <div className="flex flex-wrap items-center gap-2 px-2 py-2">
            <Text text="Leyendas:" custom className="text-base-700 text-sm font-medium" />
            <div className="flex flex-wrap items-center gap-2 rounded-xl bg-base-100 p-2">
                <span className="h-3 w-3 rounded-full bg-black" />
                <Text text="En proceso" custom className="text-base-700 text-xs" />
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-xl bg-base-100 p-2">
                <span className="h-3 w-3 rounded-full bg-green-600" />
                <Text text="Validada / Transfusión registrada" custom className="text-base-700 text-xs" />
            </div>
            <div className="flex flex-wrap items-center gap-2 rounded-xl bg-base-100 p-2">
                <span className="h-3 w-3 rounded-full bg-red-600" />
                <Text text="Cancelada / Rechazada / Efectos adversos" custom className="text-base-700 text-xs" />
            </div>
        </div>
    )
}
