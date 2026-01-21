import React from 'react';
import { Upload } from 'antd';
import { Image } from '@heroui/react';
import { UploadCloud, X } from 'lucide-react';
import { API_ROOT } from '@/shared/config/global-vars';

const { Dragger } = Upload;

export interface ImageUploaderProps {
    label?: string;
    filenames: string[];
    onChange: (filenames: string[]) => void;
    isRequired?: boolean;
    multiple?: boolean;
    maxCount?: number;
    accept?: string;
    className?: string;
    showPreview?: boolean;
    uploadUrl?: string;
    description?: string;
    errorMessage?: string;
    isInvalid?: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({
    label,
    filenames = [],
    onChange,
    isRequired = false,
    multiple = true,
    maxCount,
    accept = 'image/*',
    className = '',
    showPreview = true,
    uploadUrl = `${API_ROOT}/uploads`,
    description = 'SVG, PNG, JPG ou GIF (MAX. 800x400px)',
    errorMessage,
    isInvalid = false,
}) => {
    const handleChange = (info: any) => {
        const uploadedFiles = [...filenames];

        if (info.file.status === 'done') {
            if (info.file.response?.filename) {
                uploadedFiles.push(info.file.response.filename);
                onChange(uploadedFiles);
            }
        }
    };

    const handleRemove = (filename: string) => {
        const updatedFilenames = filenames.filter((f) => f !== filename);
        onChange(updatedFilenames);
    };

    const uploadProps = {
        name: 'file',
        multiple,
        maxCount,
        accept,
        action: uploadUrl,
        onChange: handleChange,
        showUploadList: false,
    };

    return (
        <div className={className}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                    {isRequired && <small className="text-red-500 ml-2 text-[13px]">*</small>}
                </label>
            )}

            <Dragger
                {...uploadProps}
                className={`${isInvalid ? 'border-red-300' : 'border-gray-300'}`}
                style={{
                    padding: '20px',
                    backgroundColor: 'white',
                    borderWidth: '1px',
                    borderStyle: 'dashed',
                }}
            >
                <div className="flex flex-col items-center mb-2">
                    <UploadCloud className="h-7 w-7 text-gray-400" />
                </div>
                <p className="ant-upload-hint">
                    Cliquez ou glissez
                    <br />
                    <span className="text-[12px]">{description}</span>
                </p>
                {filenames.length > 0 && (
                    <p className="text-green-600 text-sm mt-2">
                        {filenames.length} image(s) téléchargée(s)
                    </p>
                )}
            </Dragger>

            {isInvalid && errorMessage && (
                <p className="text-red-500 text-xs mt-1">{errorMessage}</p>
            )}

            {showPreview && filenames.length > 0 && (
                <div className="flex gap-2 mt-4 flex-wrap">
                    {filenames.map((filename, index) => (
                        <div key={`${filename}-${index}`} className="relative group">
                            <Image
                                alt={`Image ${index + 1}`}
                                src={`${API_ROOT}/uploads/${filename}`}
                                width={90}
                                height={90}
                                className="rounded-lg"
                            />
                            <button
                                type="button"
                                onClick={() => handleRemove(filename)}
                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ImageUploader;
