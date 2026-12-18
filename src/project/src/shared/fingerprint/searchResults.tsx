interface Props {
    result: any;
}
//! Ejemplo para cachar la información
const SearchResult = ({ result }: Props) => {
    if (!result) return null;

    return (
        <div className="mt-4">
            <h4 className="font-semibold mb-2">Resultado de Búsqueda</h4>
            <pre>{JSON.stringify(result, null, 2)}</pre>
        </div>
    );
};

export default SearchResult;
