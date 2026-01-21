'use client';
import { useEffect, useState } from "react";
import { Input, Textarea, Button, Switch, Select, SelectItem, Image, addToast, Spinner, Badge, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@heroui/react";
import { API_ROOT } from "@config/global-vars";
import { Upload } from "antd";
import { UploadCloud } from "lucide-react";
import { useFetchCategoriesQuery } from "@lib/api/categories-api";
import { useLazyFetchProductQuery, useUpdateProductMutation } from "@lib/api/products-api";
import { useCreateGallerieMutation, useDeleteGallerieMutation, useFetchGalleriesQuery } from "@lib/api/gallerie-api";

export default function ProductEditModal({ isOpen, onClose, product }: any) {
    // State
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [promoPrice, setPromoPrice] = useState("");
    const [discount, setDiscount] = useState("");
    const [description, setDescription] = useState("");
    const [stock, setStock] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [filenames, setFilenames] = useState<string[]>([]);
    const [isActive, setIsActive] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const [isUploadingImage, setIsUploadingImage] = useState(false);

    const [fetchProduct, { data: productData, isLoading: isLoadingProduct }] = useLazyFetchProductQuery();

    const { data: categories, isLoading: isLoadingCategories } = useFetchCategoriesQuery();
    const { data: galleries } = useFetchGalleriesQuery(product?.id || "");

    // API mutations
    const [updateProduct] = useUpdateProductMutation();
    const [createGallerie] = useCreateGallerieMutation();
    const [deleteGallerie] = useDeleteGallerieMutation();

    const { Dragger } = Upload;

    useEffect(() => {
        if (product) {
            fetchProduct(product.id);
        }
    }, [product]);

    useEffect(() => {
        if (productData) {
            setName(productData.name || "");
            setDescription(productData.description || "");
            setPrice(productData?.price ? productData.price.toString() : "");
            setStock(productData?.stock ? productData.stock.toString() : "");
            setIsActive(productData.status || false);
            setSelectedCategory(productData.category || "");
            setPromoPrice(productData.promoPrice ? productData.promoPrice.toString() : "");
            setDiscount(productData.discount ? productData.discount.toString() : "");
            setPreviewImage(null);
        }
    }, [productData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        const id = product.id;
        const data = {
            name,
            description,
            price: Number(price),
            stock: Number(stock),
            status: isActive,
            category: selectedCategory,
            promoPrice: promoPrice ? Number(promoPrice) : 0,
            discount: discount ? Number(discount) : 0,
        };
        try {
            setIsLoading(true);
            await updateProduct({ id, ...data }).unwrap();
            addToast({
                title: "Succès",
                description: "Produit mis à jour avec succès",
                color: "success"
            });
            onClose();
            setIsLoading(false);
        } catch (error: any) {
            setIsLoading(false);
            setError(id ? "Erreur lors de la mise à jour du produit" : "Erreur lors de la création du produit");
        }
    };

    const props = {
        name: 'file',
        multiple: true,
        action: `${API_ROOT}/uploads`,
        onChange(info: any) {
            if (info.file.status === 'done') {
                if (info.file.response?.filename) {
                    setFilenames(prev => [...prev, info.file.response.filename]);
                    createGallerie({ name: info.file.response.filename, product: product.id }).unwrap();
                }
            } else if (info.file.status === 'error') {
                addToast({
                    title: "Erreur",
                    description: "Erreur lors du téléchargement de l'image",
                    color: "danger"
                });
            }
        },
        onDrop() { },
        accept: '.png,.jpg,.jpeg,.gif',
        beforeUpload: (file: any) => {
            const isValidType = ['image/jpeg', 'image/png', 'image/gif'].includes(file.type);
            const isLt2M = file.size / 1024 / 1024 < 2;

            if (!isValidType) {
                addToast({
                    title: "Erreur",
                    description: "Vous pouvez uniquement uploader des images JPG/PNG/GIF !",
                    color: "danger"
                });
            }
            if (!isLt2M) {
                addToast({
                    title: "Erreur",
                    description: "L'image doit faire moins de 2MB !",
                    color: "danger"
                });
            }
            return isValidType && isLt2M;
        }
    };

    const handleDeleteImage = async (item: any) => {
        await deleteGallerie(item.id).unwrap();
    };

    const handleImageChange = async (filename: string) => {
        setIsUploadingImage(true);
        try {
            await updateProduct({ id: product.id, image: filename }).unwrap();
            await fetchProduct(product.id);
            addToast({
                title: "Succès",
                description: "Image mise à jour avec succès",
                color: "success"
            });
        } catch (error) {
            addToast({
                title: "Erreur",
                description: "Erreur lors de la mise à jour de l'image",
                color: "danger"
            });
        } finally {
            setIsUploadingImage(false);
            setPreviewImage(null); // Reset preview after successful update
        }
    }

    // Function to get the current image source
    const getCurrentImageSrc = () => {
        if (previewImage) {
            return previewImage;
        }
        if (productData?.image) {
            return `${API_ROOT}/uploads/${productData.image}`;
        }
        if (product?.image) {
            return `${API_ROOT}/uploads/${product.image}`;
        }
        return "https://placehold.co/400x400?text=No+Image";
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            size="5xl"
            scrollBehavior="inside"
            isDismissable={!isLoading}
            hideCloseButton={isLoading}
            backdrop={"blur"}
        >
            <ModalContent>
                <form onSubmit={handleSubmit}>
                    <ModalHeader className="flex flex-col gap-1">
                        <h2 className="text-xl font-bold">Modifier le produit</h2>
                        <p className="text-sm text-gray-600">Modifiez les informations de votre produit</p>
                    </ModalHeader>

                    <ModalBody>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div className="mb-4">
                                    <label className="label">Nom du produit</label>
                                    <Input
                                        id="name"
                                        value={name}
                                        variant="bordered"
                                        isRequired
                                        onChange={(e) => setName(e.target.value)}
                                        classNames={{ inputWrapper: "input-control" }}
                                        labelPlacement="outside"
                                        placeholder="Nom du produit"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="label">Catégorie</label>
                                    <Select
                                        isRequired
                                        variant="bordered"
                                        classNames={{
                                            trigger: "rounded-lg border-gray-200 h-12 border-1 bg-white hover:bg-white focus-within:bg-white"
                                        }}
                                        labelPlacement="outside"
                                        placeholder="Sélectionner une catégorie"
                                        isLoading={isLoadingCategories}
                                        defaultSelectedKeys={[String(product?.category.id)]}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                    >
                                        {categories?.data.map((category: any) => (
                                            <SelectItem key={category.id.toString()}>
                                                {category.name}
                                            </SelectItem>
                                        ))}
                                    </Select>
                                </div>
                                <div className="mb-4">
                                    <label className="label">Description</label>
                                    <Textarea
                                        id="description"
                                        value={description}
                                        variant="bordered"
                                        isRequired
                                        labelPlacement="outside"
                                        onChange={(e) => setDescription(e.target.value)}
                                        classNames={{ inputWrapper: "input-control" }}
                                        placeholder="Description du produit"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-2">
                                    <div className="mb-4">
                                        <label className="label">Prix</label>
                                        <Input
                                            id="price"
                                            value={price}
                                            variant="bordered"
                                            isRequired
                                            type="number"
                                            onChange={(e) => setPrice(e.target.value)}
                                            classNames={{ inputWrapper: "input-control" }}
                                            labelPlacement="outside"
                                            placeholder="0.00"
                                            startContent={
                                                <div className="pointer-events-none flex items-center">
                                                    <span className="text-default-400 text-small">CFA</span>
                                                </div>
                                            }
                                        />
                                    </div>
                                    <div className="mb-4">
                                        <label className="label">Prix promo <span className="text-xs font-normal text-gray-600">(optionnel)</span></label>
                                        <Input
                                            id="promo-price"
                                            value={promoPrice}
                                            variant="bordered"
                                            type="number"
                                            onChange={(e) => setPromoPrice(e.target.value)}
                                            classNames={{ inputWrapper: "input-control" }}
                                            labelPlacement="outside"
                                            placeholder="0.00"
                                            startContent={
                                                <div className="pointer-events-none flex items-center">
                                                    <span className="text-default-400 text-small">CFA</span>
                                                </div>
                                            }
                                        />
                                    </div>
                                </div>

                                <div className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div>
                                        <label className="label">Statut du produit</label>
                                        <p className="text-sm text-gray-600">
                                            {isActive ? 'Visible' : 'Masqué'} dans la boutique
                                        </p>
                                    </div>
                                    <Switch
                                        isSelected={isActive}
                                        onValueChange={setIsActive}
                                        color="success"
                                    />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="mt-0">
                                    <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">
                                        Catalogues<small className="text-red-500 ml-2 text-[13px]">*</small>
                                    </label>

                                    <Dragger
                                        {...props}
                                        showUploadList={false}
                                        className={`${filenames.length === 0 ? 'border-red-300' : 'border-gray-300'} hover:border-blue-500 transition-colors`}
                                        style={{
                                            padding: '20px',
                                            backgroundColor: 'white',
                                            borderWidth: '1px',
                                            borderStyle: 'dashed',
                                            borderRadius: '8px'
                                        }}>
                                        <div className="flex flex-col items-center gap-2">
                                            <UploadCloud className="h-7 w-7 text-gray-400" />
                                            <p className="text-gray-600">Cliquez ou glissez vos images ici</p>
                                            <p className="text-gray-400 text-xs">SVG, PNG, JPG ou GIF (MAX. 2MB)</p>
                                            {filenames.length > 0 && (
                                                <p className="text-green-600 text-sm">{filenames.length} image(s) téléchargée(s)</p>
                                            )}
                                        </div>
                                    </Dragger>
                                    <div className="grid grid-cols-4 gap-1 mt-4">
                                        {galleries?.map((item: any, index: number) => (
                                            <div key={index} className="relative group">
                                                <Badge color="danger" content="X" size="sm"
                                                    onClick={() => handleDeleteImage(item)}
                                                    className="cursor-pointer">
                                                    <Image
                                                        alt={`Product image ${index + 1}`}
                                                        src={`${API_ROOT}/uploads/${item.name}`}
                                                        width={100}
                                                        height={100}
                                                        className="rounded-lg object-cover"
                                                    />
                                                </Badge>
                                            </div>
                                        ))}
                                    </div>
                                </div>


                                <div className="mt-6">
                                    <label htmlFor="stock" className="block text-sm font-medium text-gray-700">
                                        Image mise en avant<small className="text-red-500 ml-2 text-[13px]">*</small>
                                    </label>
                                    <label className="cursor-pointer inline-block relative">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={async (e) => {
                                                const file = e.target.files?.[0];
                                                if (file) {
                                                    // Create preview URL immediately
                                                    const previewUrl = URL.createObjectURL(file);
                                                    setPreviewImage(previewUrl);
                                                    setIsUploadingImage(true);

                                                    const formData = new FormData();
                                                    formData.append("file", file);
                                                    try {
                                                        const response = await fetch(`${API_ROOT}/uploads`, {
                                                            method: "POST",
                                                            body: formData,
                                                        });

                                                        if (!response.ok) {
                                                            throw new Error("Erreur upload");
                                                        }
                                                        const data = await response.json();
                                                        await handleImageChange(data.filename);
                                                        URL.revokeObjectURL(previewUrl);
                                                    } catch (error) {
                                                        console.error("❌ Erreur :", error);
                                                        addToast({
                                                            title: "Erreur",
                                                            description: "Erreur lors de l'upload de l'image",
                                                            color: "danger"
                                                        });
                                                        setPreviewImage(null);
                                                        URL.revokeObjectURL(previewUrl);
                                                    } finally {
                                                        setIsUploadingImage(false);
                                                    }
                                                }
                                            }}
                                        />

                                        <div className="relative">
                                            <Image
                                                alt="Product main image"
                                                src={getCurrentImageSrc()}
                                                width={150}
                                                height={150}
                                                className={`rounded-lg object-cover mt-2 border border-gray-300 hover:opacity-80 transition ${isUploadingImage ? 'opacity-75' : ''}`}
                                            />

                                            {isUploadingImage && (
                                                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-lg mt-2">
                                                    <Spinner size="sm" color="white" />
                                                </div>
                                            )}

                                            {previewImage && (
                                                <div className="absolute top-3 right-1 bg-blue-500 text-white text-xs px-2 py-1 rounded">
                                                    Preview
                                                </div>
                                            )}
                                        </div>
                                    </label>

                                </div>
                            </div>
                        </div>
                    </ModalBody>

                    <ModalFooter>
                        <Button variant="flat" onPress={onClose}>
                            Annuler
                        </Button>
                        <Button
                            type="submit"
                            color="primary"
                            isLoading={isLoading}>
                            Modifier le produit
                        </Button>
                    </ModalFooter>
                </form>
            </ModalContent>
        </Modal>
    );
}