'use client';
import { useState, useCallback, useMemo } from "react";
import {
    Table,
    TableHeader,
    TableColumn,
    TableBody,
    TableRow,
    TableCell,
    Input,
    Button,
    DropdownTrigger,
    Dropdown,
    DropdownMenu,
    DropdownItem,
    Pagination,
    useDisclosure,
    Spinner,
    Image,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    ModalContent
} from "@heroui/react";
import { EllipsisVertical, Search, Plus, Edit, Trash2, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import { Product } from "@lib/api/products-service";
import { useUser } from "@lib/contexts/user-context";
import { useModal } from "@lib/contexts/modal-context";
import { API_ROOT } from "@config/global-vars";
import ProductCreateModal from "@/app/dashboard/produits/product-create";
import ProductEditModal from "@/app/dashboard/produits/product-edit";
import { useDeleteProductMutation, useGetProductsByUserIdQuery } from "@lib/api/products-api";
import ProductDetailModal from "./product-detail";

// Utilitaires
const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
};

const getImage = (product: Product) => {
    return product.image ? `${API_ROOT}/uploads/${product.image}` : '/img/placeholder.jpg';
};

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'XOF',
        minimumFractionDigits: 0,
    }).format(price).replace('XOF', 'FCFA');
};

const columns = [
    { name: "ID", uid: "id", sortable: true },
    { name: "PRODUIT", uid: "name", sortable: true },
    { name: "DESCRIPTION", uid: "description", sortable: false },
    { name: "PRIX", uid: "price", sortable: true },
    { name: "DATE D'AJOUT", uid: "createdAt", sortable: true },
    { name: "ACTIONS", uid: "actions", sortable: false }
];

const INITIAL_VISIBLE_COLUMNS = ["id", "name", "price", "createdAt", "actions"];

export default function ProductsPage() {
    const router = useRouter();
    const { user } = useUser();
    const { showSuccess, showError } = useModal();
    const [filterValue, setFilterValue] = useState("");
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const { data: productList = { data: [] }, isLoading } = useGetProductsByUserIdQuery({ userId: user?.id || 0 });
    const products: Product[] = Array.isArray(productList) ? productList : productList?.data ?? [];
    const [deleteProducts] = useDeleteProductMutation();

    const [sortDescriptor, setSortDescriptor] = useState<{
        column: string;
        direction: "ascending" | "descending";
    }>({ column: "id", direction: "descending" });
    const [page, setPage] = useState(1);

    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const { isOpen, onOpen, onClose } = useDisclosure();

    // Modal d'ajout de produit
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Modal d'édition de produit
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [productToEdit, setProductToEdit] = useState<Product | null>(null);

    // Modal de confirmation de suppression
    const [deleteConfirmation, setDeleteConfirmation] = useState<{
        isOpen: boolean;
        product: Product | null;
    }>({ isOpen: false, product: null });


    const handleEdit = (product: Product) => {
        setProductToEdit(product);
        setIsEditModalOpen(true);
    };

    const handleView = (product: Product) => {
        setSelectedProduct(product);
        onOpen();
    };

    const handleDelete = (product: Product) => {
        setDeleteConfirmation({ isOpen: true, product });
    };

    const confirmDelete = async () => {
        if (!deleteConfirmation.product) return;

        try {
            await deleteProducts(deleteConfirmation.product.id).unwrap();
            setDeleteConfirmation({ isOpen: false, product: null });
        } catch (error: any) {
            const errorMessage = error.message || 'Impossible de supprimer le produit';
            showError('Erreur', errorMessage);
        }
    };


    const hasSearchFilter = Boolean(filterValue);

    const headerColumns = useMemo(() => columns.filter(col => Array.from(INITIAL_VISIBLE_COLUMNS).includes(col.uid)), []);

    const filteredItems = useMemo(() => {
        let items = [...products];

        if (hasSearchFilter) {
            items = items.filter(item =>
                item.name.toLowerCase().includes(filterValue.toLowerCase()) ||
                item.description?.toLowerCase().includes(filterValue.toLowerCase())
            );
        }

        return items;
    }, [products, filterValue]);

    const pages = Math.ceil(filteredItems.length / rowsPerPage) || 1;

    const items = useMemo(() => {
        const start = (page - 1) * rowsPerPage;
        return filteredItems.slice(start, start + rowsPerPage);
    }, [page, filteredItems, rowsPerPage]);

    const sortedItems = useMemo(() => {
        return [...items].sort((a, b) => {
            const first = a[sortDescriptor.column as keyof Product];
            const second = b[sortDescriptor.column as keyof Product];
            const cmp = first < second ? -1 : first > second ? 1 : 0;
            return sortDescriptor.direction === "descending" ? -cmp : cmp;
        });
    }, [sortDescriptor, items]);

    const renderCell = useCallback((product: Product, columnKey: string) => {
        const cellValue = product[columnKey as keyof Product];

        switch (columnKey) {
            case "id":
                return <div className="text-sm">{cellValue}</div>;
            case "name":
                return (
                    <div className="flex items-center space-x-2">
                        <Image
                            src={getImage(product)}
                            alt={product.name}
                            className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div>
                            <p className="font-medium">{product.name}</p>
                        </div>
                    </div>
                );
            case "description":
                return <div className="text-sm text-gray-600 max-w-40 truncate">{product.description}</div>;
            case "price":
                return <div className="text-sm">{formatPrice(product.price)}</div>;
            case "stock":
                return <div className="text-sm">{cellValue}</div>;
            case "createdAt":
                return <div className="text-sm">{formatDate(product.createdAt)}</div>;
            case "actions":
                return (
                    <div className="relative flex justify-end">
                        <Dropdown>
                            <DropdownTrigger>
                                <Button isIconOnly size="sm" variant="light">
                                    <EllipsisVertical className="text-black-400 w-5 h-5" />
                                </Button>
                            </DropdownTrigger>
                            <DropdownMenu>
                                <DropdownItem
                                    key="view"
                                    startContent={<Eye size={16} />}
                                    onClick={() => handleView(product)}>
                                    Voir
                                </DropdownItem>
                                <DropdownItem
                                    key="edit"
                                    startContent={<Edit size={16} />}
                                    onClick={() => handleEdit(product)}>
                                    Modifier
                                </DropdownItem>
                                <DropdownItem
                                    key="delete"
                                    className="text-danger"
                                    color="danger"
                                    startContent={<Trash2 size={16} />}
                                    onClick={() => handleDelete(product)}>
                                    Supprimer
                                </DropdownItem>
                            </DropdownMenu>
                        </Dropdown>
                    </div>
                );
            default:
                return cellValue;
        }
    }, [handleEdit, handleView, handleDelete]);

    const onSearchChange = useCallback((value: string) => {
        setFilterValue(value);
        setPage(1);
    }, []);

    const onClear = useCallback(() => {
        setFilterValue("");
        setPage(1);
    }, []);

    const onRowsPerPageChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
        setRowsPerPage(Number(e.target.value));
        setPage(1);
    }, []);

    const topContent = useMemo(() => (
        <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Mes Produits</h1>
            </div>
            <div className="flex justify-between gap-3 items-end">
                <Input
                    isClearable
                    className="w-full sm:max-w-[44%]"
                    placeholder="Rechercher par nom ou description..."
                    startContent={<Search size={18} />}
                    value={filterValue}
                    onClear={onClear}
                    variant="bordered"
                    classNames={{ inputWrapper: "input-control" }}
                    onValueChange={onSearchChange}
                />
                <div className="flex gap-3">
                    <Button color="primary" endContent={<Plus size={18} />} onPress={() => setIsAddModalOpen(true)}>
                        Ajouter un produit
                    </Button>
                </div>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-default-400 text-small">Total: {filteredItems.length} produits</span>
                <label className="flex items-center text-default-400 text-small">
                    Lignes par page:
                    <select
                        className="bg-transparent outline-none text-default-400 text-small ml-2"
                        onChange={onRowsPerPageChange}
                        defaultValue={10}>
                        {[5, 10, 15, 20].map(pageSize => (
                            <option key={pageSize} value={pageSize}>{pageSize}</option>
                        ))}
                    </select>
                </label>
            </div>
        </div>
    ), [filterValue, filteredItems.length, onSearchChange, onClear, onRowsPerPageChange]);

    const bottomContent = useMemo(() => (
        <div className="py-2 px-2 flex justify-center">
            <Pagination
                isCompact
                showControls
                showShadow
                color="primary"
                page={page}
                total={pages}
                onChange={setPage}
            />
        </div>
    ), [page, pages]);

    return (
        <div>
            <Table
                isCompact
                removeWrapper
                isStriped
                aria-label="Tableau des produits"
                bottomContent={bottomContent}
                bottomContentPlacement="outside"
                sortDescriptor={sortDescriptor}
                topContent={topContent}
                topContentPlacement="outside"
                onSortChange={(descriptor) => {
                    setSortDescriptor({
                        column: descriptor.column as string,
                        direction: descriptor.direction as "ascending" | "descending"
                    });
                }}
                classNames={{
                    th: "py-2 bg-[#fafafa] text-black border-b border-gray-200",
                    td: "py-3",
                    tr: "h-14 border-b border-gray-200"
                }}
            >
                <TableHeader columns={headerColumns}>
                    {(column) => (
                        <TableColumn
                            key={column.uid}
                            align={column.uid === "actions" ? "center" : "start"}
                            allowsSorting={column.sortable}
                        >
                            {column.name}
                        </TableColumn>
                    )}
                </TableHeader>
                <TableBody
                    emptyContent="Aucun produit trouvé"
                    items={sortedItems}
                    isLoading={isLoading}
                    loadingContent={<Spinner label="Chargement..." />}
                >
                    {(item) => (
                        <TableRow key={item.id}>
                            {(columnKey) => <TableCell>{renderCell(item, columnKey as string)}</TableCell>}
                        </TableRow>
                    )}
                </TableBody>
            </Table>

            {/* Modal de détail du produit */}
            <ProductDetailModal
                isOpen={isOpen}
                onClose={onClose}
                productId={selectedProduct?.id}
            />

            {/* Modal de confirmation de suppression */}
            <Modal
                isOpen={deleteConfirmation.isOpen}
                onClose={() => setDeleteConfirmation({ isOpen: false, product: null })}
            >
                <ModalContent>
                    <ModalHeader>
                        <h3 className="text-xl font-semibold">Confirmation de suppression</h3>
                    </ModalHeader>
                    <ModalBody>
                        <p>Êtes-vous sûr de vouloir supprimer le produit "{deleteConfirmation.product?.name}" ?</p>
                        <p className="text-gray-500 text-sm mt-2">Cette action est irréversible.</p>
                    </ModalBody>
                    <ModalFooter>
                        <Button
                            variant="light"
                            onPress={() => setDeleteConfirmation({ isOpen: false, product: null })}
                        >
                            Annuler
                        </Button>
                        <Button
                            color="danger"
                            onPress={confirmDelete}
                        >
                            Supprimer
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>

            <ProductCreateModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />

            <ProductEditModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                product={productToEdit}
            />
        </div>
    );
}