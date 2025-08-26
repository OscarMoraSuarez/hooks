import { useKart } from "./hooks/useKart";
import './App.css'

function App() {

  const{code,Total,products,productList, handleInputChange,addProduct,incrementQuantity,reduceQuantity,removeItem}=useKart();
  console.log(productList)
  console.log(products)
  return (
    <>
      <div>
        <h3>Total $</h3>
        <h2>{Total}</h2>

      </div>

      <div className="card">
        <input
          onChange={handleInputChange}
          type="text"
          name='code'
          value={code}
        />
        <button
          onClick={addProduct}
        >
          send
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <div>
        <h2>ProductList</h2>
        <ul>
          {productList.map(
            (product, index) => <li key={index}>Producto:{product.productName} ${product.productPrice} Q{product.cantidad}
              <button
                onClick={()=>reduceQuantity(product.productCode)}    
                >-</button>
              <button
                onClick={()=>incrementQuantity(product.productCode)}    
                >+</button>
              <button
                onClick={()=>removeItem(product.productCode)}    
                >d</button></li>
          )}
        </ul>

      </div>

    </>
  )
}

export default App
