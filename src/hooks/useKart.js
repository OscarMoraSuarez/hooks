import { useState, useEffect } from 'react'

export const useKart = () => {
const [productList, setProductList] = useState([]);
const [Total, setTotal] = useState(0);
const [code, setCode] = useState("")
  useEffect(() => {
    setTotal(prevTotal => {
      let newTotal = 0;
      productList.forEach(item => {
        newTotal += item.cantidad * item.productPrice;
      });
      return newTotal;
    });
  }, [productList])
const products = [
    {
      productName: "producto1",
      productCode: 1,
      productPrice: 100
    },
    {
      productName: "producto2",
      productCode: 2,
      productPrice: 200
    },
    {
      productName: "producto3",
      productCode: 3,
      productPrice: 300
    }
  ] 
  
  const handleInputChange = ({ target }) => {
    const { name, value } = target;
    setCode(value)
    console.log(name, value);
  }

  const addProduct = () => {
    
    const foundProduct = products.find(product => product.productCode == code);
    if (!!foundProduct) {
      setProductList(prevProductList => [
        ...productList,
        { ...foundProduct, cantidad: 1 }
      ])
    } else {
      console.log("not found product");
    }
    setCode("")
    
  }

  const incrementQuantity = (productCode) => {
    setProductList(prevProductList => {
      const updatedProductList = [...prevProductList];
      const foundProductIndex = updatedProductList.findIndex(item => item.productCode === productCode);
      if (foundProductIndex !== -1) {
        const updatedProduct = { ...updatedProductList[foundProductIndex] };
        updatedProduct.cantidad += 1;
        updatedProductList[foundProductIndex] = updatedProduct;
      }
      return updatedProductList;
    });
  };

  const reduceQuantity = (productCode) => {
    setProductList(prevProductList => {
      const updatedProductList = [...prevProductList];
      const foundProductIndex = updatedProductList.findIndex(item => item.productCode === productCode);
      if (foundProductIndex !== -1) {
        const updatedProduct = { ...updatedProductList[foundProductIndex] };
        updatedProduct.cantidad -= 1;
        updatedProductList[foundProductIndex] = updatedProduct;
      }
      return updatedProductList;
    });
  };

  const removeItem=(productCode)=>{
    setProductList(prevProductList=>{
      const updatedProductList = [...prevProductList];
      const foundProductIndex = updatedProductList.findIndex(item => item.productCode === productCode);
      if (foundProductIndex !== -1) {
        updatedProductList.splice(foundProductIndex, 1);
      }
      return updatedProductList;
    }

    )
  };
  return{
    code,
    Total,
    products,
    productList,
    handleInputChange,
    addProduct,
    incrementQuantity,
    reduceQuantity,
    removeItem
 } 
}
