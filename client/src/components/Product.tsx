import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, deleteProduct, getAllProducts, type Product } from "../store/slice/sliceProduct";
import { Form, Input, InputNumber, Button, Upload, Card, Row, Col, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import axios from "axios";

export default function ProductManager() {
    const dispatch: any = useDispatch();
    const products = useSelector((state: any) => state.product);

    const [fileList, setFileList] = useState<any[]>([]);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        dispatch(getAllProducts());
    }, [dispatch]);

    const handleUpload = async () => {
        if (fileList.length === 0) return "";
        setUploading(true);
        const formData = new FormData();
        formData.append("file", fileList[0].originFileObj);
        formData.append("upload_preset", import.meta.env.VITE_PROJECT_NAME);

        try {
            const res = await axios.post(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`, formData);
            setUploading(false);
            return res.data.secure_url;
        } catch (error) {
            setUploading(false);
            console.log("Upload ảnh thất bại", error);
            return "";
        }
    };

    const onFinish = async (values: any) => {
        const url = await handleUpload();
        if (!url) return;

        const product: Product = {
            name: values.name,
            price: values.price,
            description: values.description,
            imageUrl: url,
        };

        dispatch(addProduct(product));
        message.success("Thêm sản phẩm thành công");
    };

    const handleDelete = (id: any) => {
        if (!confirm("Bạn có chắc muốn xóa sản phẩm hay không")) return;
        dispatch(deleteProduct(id));
        message.success("Xóa sản phẩm thành công");
    };

    return (
        <div>
            <h2>Quản lý sản phẩm</h2>
            <Form layout="vertical" onFinish={onFinish}>
                <Form.Item
                    label="Tên sản phẩm"
                    name="name"
                    rules={[{ required: true, message: "Nhập tên sản phẩm" }]}
                >
                    <Input placeholder="Nhập tên sản phẩm" />
                </Form.Item>

                <Form.Item
                    label="Giá"
                    name="price"
                    rules={[{ required: true, message: "Nhập giá sản phẩm" }]}
                >
                    <InputNumber
                        style={{ width: "100%" }}
                        placeholder="Nhập giá sản phẩm"
                    />
                </Form.Item>

                <Form.Item label="Mô tả" name="description">
                    <Input.TextArea rows={3} placeholder="Nhập mô tả sản phẩm" />
                </Form.Item>

                <Form.Item
                    label="Ảnh sản phẩm"
                    name="image"
                    rules={[{ required: true, message: "Vui lòng chọn ảnh" }]}
                >
                    <Upload
                        listType="picture-card"
                        fileList={fileList}
                        onChange={({ fileList }) => setFileList(fileList)}
                        beforeUpload={() => false}>
                        {fileList.length >= 1 ? null : (
                            <div>
                                <PlusOutlined />
                                <div style={{ marginTop: 8 }}>Upload</div>
                            </div>
                        )}
                    </Upload>
                </Form.Item>

                <Button type="primary" htmlType="submit" loading={uploading}>Thêm sản phẩm</Button>
            </Form>

            <Row gutter={[16, 16]} style={{ marginTop: 20 }}>
                {products.product.map((item: Product, index: number) => (
                    <Col span={6} key={index}>
                        <Card
                            hoverable
                            cover={
                                <img
                                    alt={item.name}
                                    src={item.imageUrl}
                                    style={{ height: 200, objectFit: "cover" }}
                                />}>
                            <Card.Meta
                                title={`${item.name} - ${item.price} đ`}
                                description={item.description} />
                            <Button
                                danger
                                style={{ marginTop: 10 }}
                                onClick={() => handleDelete(item.id)}>Xóa</Button>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
}
