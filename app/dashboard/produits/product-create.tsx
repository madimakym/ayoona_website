'use client';
import { useState } from "react";
import { Modal, ModalContent, Input, Textarea, Button, Switch, Select, SelectItem, Image, addToast, Alert, ModalHeader, ModalBody, ModalFooter } from "@heroui/react";
import { UploadCloud } from "lucide-react";
import { useFetchCategoriesQuery } from "@lib/api/categories-api";
import { useCreateProductMutation } from "@lib/api/products-api";
import { Upload } from "antd";
import { API_ROOT } from "@config/global-vars";

interface ProductCreateModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function ProductCreateModal({ isOpen, onClose }: ProductCreateModalProps) {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [promoPrice, setPromoPrice] = useState("");
    const [isActive, setIsActive] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [filenames, setFilenames] = useState<string[]>([]);
    const { data: categories, isLoading: isLoadingCategories } = useFetchCategoriesQuery();
    const [createProduct] = useCreateProductMutation();
    const { Dragger } = Upload;
    const [selectedCategory, setSelectedCategory] = useState("");


    console.log('categories', categories);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        var data = {
            name,
            description,
            price: Number(price),
            categoryId: Number(selectedCategory),
            isActive,
            promoPrice: promoPrice ? Number(promoPrice) : 0,
            images: filenames,
            stock: 0
        };

        try {
            setIsLoading(true);
            const res = await createProduct(data).unwrap();
            setIsLoading(false);
            onClose();
            setName("");
            setPrice("");
            setDescription("");
            setPromoPrice("");
            setIsActive(true);
            setSelectedCategory("");
            setFilenames([]);

            addToast({
                title: "Succès",
                description: res.message,
                color: "success"
            })
        } catch (error: any) {
            setIsLoading(false);
            setError("Erreur lors de la création du produit");
        } finally {
            setIsLoading(false);
        }
    };


    const props = {
        name: 'file',
        multiple: true,
        action: `${API_ROOT}/uploads`,
        onChange(info: any) {
            const uploadedFiles = [...filenames];
            if (info.file.status === 'done') {
                if (info.file.response?.filename) {
                    uploadedFiles.push(info.file.response.filename);
                }
            }
            setFilenames(uploadedFiles);
        },
        onDrop() { },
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
                    <ModalHeader className="flex flex-col gap-1 mb-6">
                        <h2 className="text-xl font-bold">Ajouter un nouveau produit</h2>
                        <p className="text-sm text-gray-600 font-medium">Créez un nouveau produit pour votre boutique</p>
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
                                            trigger: "shadow-[0px] rounded-lg border-gray-200 h-12 border-1 bg-white hover:bg-white focus-within:bg-white"
                                        }}
                                        labelPlacement="outside"
                                        placeholder="Sélectionner une catégorie"
                                        isLoading={isLoadingCategories}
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
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">
                                        Image du produit<small className="text-red-500 ml-2 text-[13px]">*</small>
                                    </label>

                                    <Dragger
                                        {...props}
                                        showUploadList={false}
                                        className={`${filenames.length === 0 ? 'border-red-300' : 'border-gray-300'}`}
                                        style={{
                                            padding: '20px',
                                            backgroundColor: 'white',
                                            borderWidth: '1px',
                                            borderStyle: 'dashed'
                                        }}
                                    >
                                        <div className="flex flex-col items-center mb-2">
                                            <UploadCloud className={`h-7 w-7 text-gray-400`} />
                                        </div>
                                        <p className="ant-upload-hint">Cliquez ou glissez<br />
                                            <span className="text-[12px]">SVG, PNG, JPG ou GIF (MAX. 800x400px)</span>
                                        </p>
                                        {filenames.length > 0 && (
                                            <p className="text-green-600 text-sm mt-2">{filenames.length} image(s) téléchargée(s)</p>
                                        )}
                                    </Dragger>
                                </div>

                                <div className="flex gap-2 mt-4">
                                    {
                                        filenames?.map((item, index) => (
                                            <Image
                                                key={`${item}-${index}`}
                                                alt="HeroUI hero Image"
                                                src={`${API_ROOT}/uploads/${item}`}
                                                width={90}
                                                height={90}
                                                className="rounded-lg"
                                            />
                                        ))
                                    }
                                </div>
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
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

                                {error && <Alert color="danger" title={error}
                                    variant="faded"
                                    onClose={() => setError(null)}
                                />}
                            </div>
                        </div>

                    </ModalBody>

                    <ModalFooter>
                        <Button
                            variant="flat"
                            onPress={onClose}
                            isDisabled={isLoading}
                        >
                            Annuler
                        </Button>
                        <Button
                            type="submit"
                            color="primary"
                            isLoading={isLoading}
                            isDisabled={isLoading || !name.trim() || !price || !description.trim() || !selectedCategory || filenames.length === 0}
                        >
                            {isLoading ? "Création..." : "Créer le produit"}
                        </Button>
                    </ModalFooter>
                </form>
            </ModalContent>
        </Modal>
    );
}
