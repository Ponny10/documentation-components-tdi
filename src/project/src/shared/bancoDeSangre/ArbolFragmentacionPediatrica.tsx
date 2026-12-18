import { Text } from 'components/Text';
import type { _FragmentacionPediatricaTree } from 'models/bancoDeSangre/fragmentacionPediatrica';

const nodeClassName =
    'inline-flex min-w-24 justify-center border-base-200 rounded-sm p-2 shadow-sm';

type _ArbolFragmentacionPediatricaProps = {
    onSelect: (fragmentacion: _FragmentacionPediatricaTree) => void;
    selectedId?: string;
    tree: _FragmentacionPediatricaTree;
};

function FragmentacionNode({
    node,
    onSelect,
    selectedId,
}: {
    node: _FragmentacionPediatricaTree;
    onSelect: (fragmentacion: _FragmentacionPediatricaTree) => void;
    selectedId?: string;
}) {
    const hasChildren = node.children.length > 0;
    const isSelected = node.id === selectedId;

    return (
        <div className="flex flex-col items-start mt-2">
            <div className="flex flex-row items-center gap-2">
                <div
                    className={`
                        ${nodeClassName} items-center gap-2 hover:cursor-pointer
                        ${isSelected ? '' : 'bg-base-50'}
                        ${
                            node.estatus === 1
                                ? 'bg-success-700'
                                : [2, 5, 8].includes(node.estatus)
                                  ? 'bg-warning'
                                  : node.estatus === 3
                                    ? 'bg-error'
                                    : 'bg-white text-base-700'
                        }`}
                    onClick={() => onSelect(node)}>
                    <Text
                        text={node.clave}
                        className={`text-xs ${node.estatus === null ? 'text-base-700' : 'text-base-50'}`}
                        custom
                    />
                </div>
                {isSelected && (
                    <span
                        className={`h-4 w-4 animate-bounce rounded-full border-6 ${
                            node.estatus === 1
                                ? 'border-success-700'
                                : [2, 5, 8].includes(node.estatus)
                                  ? 'border-warning'
                                  : node.estatus === 3
                                    ? 'border-error'
                                    : 'border-base-700'
                        }`}
                    />
                )}
            </div>

            {hasChildren && (
                <div className="relative ml-2 mt-0 flex flex-col  border-l-2 border-base-200 pl-8">
                    {node.children.map((child) => (
                        <div
                            className="relative before:absolute before:-left-8 before:top-5 before:h-0.5 before:w-8 before:bg-base-200"
                            key={child.id}>
                            <FragmentacionNode
                                node={child}
                                onSelect={onSelect}
                                selectedId={selectedId}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export const ArbolFragmentacionPediatrica = ({
    onSelect,
    selectedId,
    tree,
}: _ArbolFragmentacionPediatricaProps) => {
    return (
        <div className="rounded-sm  p-2 pt-0 overflow-y-auto">
            <FragmentacionNode node={tree} onSelect={onSelect} selectedId={selectedId} />
        </div>
    );
};
