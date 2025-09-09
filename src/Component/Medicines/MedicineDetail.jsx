import { useParams } from "react-router";
import { useAddToCartMutation, useGetByIdQuery } from "../../redux/feature/api/Api";
import { Container, Row, Col, Card, Image, Spinner, Alert } from "react-bootstrap";
import img from '../../assets/pro12.png';
import { toast, ToastContainer } from "react-toastify";
import { Fade } from "react-awesome-reveal";
import Skeleton from "react-loading-skeleton";
import Loader from "../Loader/Loader";

export default function MedicineDetail() {
  const { productId } = useParams();
  const [addToCart, { isLoading: isAdding }] = useAddToCartMutation();
  const { data, error, isLoading } = useGetByIdQuery(`products/${productId}`);
  const product = data?.product;

  if (isLoading) return (
    <Container>
      <Row style={{ minHeight: '100vh', paddingTop: '230px' }}>
        <Col xs={12} md={6} lg={7} className="mb-md-0">
          <Skeleton height={400} width={"90%"} style={{ borderRadius: "10px" }} />
        </Col>
        <Col xs={12} md={6} lg={5}>
          <Skeleton height={40} className="mb-3" />
          {[...Array(5)].map((_, idx) => (
            <Skeleton key={idx} height={20} className="mb-2" />
          ))}
          <Skeleton height={100} className="mb-3" />
          <Skeleton height={40} width={"100%"} />
        </Col>
      </Row>
    </Container>
  );

  if (error) return (
    <Container>
      <Row style={{ height: '85vh' }} className="d-flex justify-content-center align-items-center py-5">
        <Alert variant="danger" className="w-50 text-center">
          فشل في جلب بيانات المنتج!
        </Alert>
      </Row>
    </Container>
  );

  const handleCart = async () => {
    try {
      await addToCart(productId).unwrap();
      toast.success('تمت إضافة المنتج إلى السلة بنجاح!');
      console.log('تمت الإضافة إلى السلة');
    } catch (error) {
      toast.error('فشل في إضافة المنتج إلى السلة!');
      console.error('فشل في الإضافة إلى السلة:', error);
    }
  };

  return (
    <Container>
      <Row style={{ minHeight: '90vh', paddingTop: '200px' }}>
        {/* صورة المنتج */}
        <Col xs={10} md={6} lg={6} className="mb-md-0 m-auto">
          <div className="img-detail">
            <Image
              src={img}
              className="rounded m-auto "
              alt="المنتج"
              style={{ height: "100%", width: "90%", objectFit: "cover",padding:'15px' }}
            />
          </div>
        </Col>

        {/* تفاصيل المنتج */}
        <Col xs={12} md={6} lg={6}>
          <Fade
            style={{ margin: "auto" }}
            delay={300}
            direction="right"
            triggerOnce={true}
            cascade
          >
            <Card.Body>
              <h1 className="title-datail text-center text-danger">{product?.name || "غير متوفر"}</h1>
              <div className="txt-detail">
                <span className="ps-3">النوع:</span>
                <span className="text-secondary ps-2">{product?.type || "غير متوفرة"}</span>
              </div>
              <div className="txt-detail">
                <span className="ps-3">العلامة التجارية:</span>
                <span className="text-secondary ps-2">{product?.brand || "غير متوفرة"}</span>
              </div>

              <div className="txt-detail">
                <span className="ps-3">الفئة:</span>
                <span className="text-secondary ps-2">{product?.category || "غير متوفرة"}</span>
              </div>

              <div className="txt-detail">
                <span className="ps-3">الفئة الفرعية:</span>
                <span className="text-secondary ps-2">{product?.sub_category || "غير متوفرة"}</span>
              </div>

              <div className="txt-detail">
                <span className="ps-3">الشركة المصنعة:</span>
                <span className="text-secondary ps-2">{product?.manufacturer || "غير متوفرة"}</span>
              </div>

              <div className="txt-detail">
                <span className="ps-3">السعر:</span>
                <span className="text-secondary ps-2">
                  {product?.price ? (
                    <>
                      <span>{product.price}</span>
                      <span className="text-success"> ل.س</span>
                    </>
                  ) : "غير متوفر"}
                </span>
              </div>
            </Card.Body>

            {/* وصف المنتج */}
            <div className="txt-detail overflow-auto" style={{ maxHeight: "200px", padding: '0 15px' }}>
              <p className="ps-3">{product?.description || "لا يوجد وصف متاح لهذا المنتج."}</p>
            </div>

            {/* زر الإضافة إلى السلة */}
            <button
              className="btn-submit mt-4 w-100"
              onClick={handleCart}
              disabled={isAdding}
            >
              {isAdding ? (
                <Spinner animation="border" size="sm" variant="light" />
              ) : (
                "أضف إلى السلة"
              )}
            </button>
          </Fade>
        </Col>
      </Row>

    </Container>
   
  );
}
