import ProductItem from "@components/productItem";
import { Avatar } from "@heroui/avatar";
import { FaStar } from "react-icons/fa";
import { API_ROOT } from "@config/global-vars";
import moment from "moment";
import { getProductsByUserSlug } from "@lib/api/products-service";

export default async function ProfilePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const products = await getProductsByUserSlug(slug);
    const user = products[0].user;

    return (
        <>
            <div className="bg-secondary text-white py-12 mb-10  ">
                <div className="container">
                    <div className="flex items-center justify-center">
                        <div className="flex items-center space-x-1">
                            <Avatar className="w-25 h-25" src={user?.avatar ? `${API_ROOT}/uploads/${user?.avatar}` : `${API_ROOT}/uploads/default-avatar.png`} />
                            <div>
                                <div className="text-white font-semibold text-[16px]">{user?.firstname} {user?.lastname}</div>
                                <div className="flex items-center space-x-1 mt-1">
                                    <FaStar className="text-primary" />
                                    <FaStar className="text-primary" />
                                    <FaStar className="text-primary" />
                                    <FaStar className="text-primary" />
                                    <FaStar className="text-white-300" />
                                    <span className="text-white text-[14px]">(4.0)</span>
                                </div>
                                <div className="text-gray-100 text-[14px]">Membre depuis {moment(user?.createdAt).format("MMM Do YY")}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="md:py-10">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {products?.map((item: any, index: number) => (
                            <ProductItem key={index} item={item} itemKey={index} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

