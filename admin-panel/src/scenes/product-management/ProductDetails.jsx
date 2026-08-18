import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BASE_URL } from "../../config";
import { Box, Button, Typography, useTheme } from "@mui/material";
import Header from "../../components/Header";
import { tokens } from "../../theme";
import Swal from "sweetalert2";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const theme = useTheme();
  const navigate = useNavigate();
  const placeholderImage =
    "https://www.pngitem.com/pimgs/m/146-1468479_my-profile-icon-blank-profile-picture-circle-hd.png";

  useEffect(() => {
    axios
      .get(`${BASE_URL}/admin/products/${id}`)
      .then((response) => {
        setProduct(response.data);
        console.log(response.data);
      })
      .catch((error) => {
        console.error("Error fetching product details:", error);
      });
  }, [id]);

  const handleDelete = () => {
    Swal.fire({
      title: "Delete Sub Admin",
      text: "Are you sure you want to delete this sub admin?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#9f0000",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        // Perform the deletion action
        axios
          .delete(`${BASE_URL}/sub-admins/${id}`)
          .then(() => {
            // Show success notification
            Swal.fire("Deleted!", "The sub admin has been deleted.", "success");
            navigate("/product-management");
          })
          .catch((error) => {
            console.error("Error deleting subadmin:", error);
            // Show error notification
            Swal.fire(
              "Error",
              "An error occurred while deleting the sub admin.",
              "error"
            );
          });
      }
    });
  };
  return (
    <Box m="20px">
      <Header title="Product Details" />
      <Box display="flex">
        <Box
          style={{
            border: "1px solid #9f0000",
            borderRadius: "10px",
            width: "200px",
            height: "200px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {product && product.images ? (
            <img
              src={product.images[0]}
              alt="Product"
              style={{
                width: "190px",
                height: "190px",
                resizeMode: "contain",
                borderRadius: "10px",
              }}
            />
          ) : (
            <img
              src={placeholderImage}
              alt="Product Placeholder"
              style={{
                width: "190px",
                height: "190px",
                resizeMode: "contain",
                borderRadius: "10px",
              }}
            />
          )}
        </Box>
        <Box>
          <Typography
            style={{
              marginLeft: "20px",
            }}
            variant="h3"
            fontWeight="bold"
          >
            {product && product.title} £{product && product.price}
          </Typography>

          <Typography
            style={{
              marginLeft: "20px",
              marginTop: "10px",
            }}
            variant="h3"
            fontWeight="bold"
          >
            {product && product.category}
          </Typography>
          <Typography
            style={{
              marginLeft: "20px",
              marginTop: "10px",
            }}
            variant="h3"
            fontWeight="bold"
          >
            {product && product.condition}
          </Typography>
          <Typography
            style={{
              marginLeft: "20px",
              marginTop: "10px",
            }}
            variant="h3"
            fontWeight="bold"
          >
            {product && product.description}
          </Typography>
        </Box>
      </Box>
      <Box display="flex" justifyContent="center">
        <Button
          variant="contained"
          sx={{
            marginTop: "20px",
            height: "50px",
            width: "200px",

            borderRadius: "10px",
            backgroundColor: tokens(theme.palette.mode).redAccent[500],
            "&:hover": {
              backgroundColor: tokens(theme.palette.mode).redAccent[400],
            },
          }}
        >
          Edit product
        </Button>
        <Button
          variant="contained"
          sx={{
            marginTop: "20px",
            height: "50px",
            width: "200px",
            borderRadius: "10px",
            marginLeft: "20px",
            backgroundColor: tokens(theme.palette.mode).primary[500],
            "&:hover": {
              backgroundColor: tokens(theme.palette.mode).primary[400],
            },
          }}
          onClick={handleDelete}
        >
          Delete product
        </Button>
      </Box>
    </Box>
  );
};

export default ProductDetails;
