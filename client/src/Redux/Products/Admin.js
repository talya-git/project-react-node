import { useState } from "react"
import { useAddProductMutation } from "../Products/ProductApiSlice"
const Admin = () => {
    // const  [add, {isError, isSuccess, isLoading, data,  error}]= useAddProductMutation()
    // const  [deletee, {isError, isSuccess, isLoading, data,  error}]= useDeleteProductMutation()
    // const  [update, {isError, isSuccess, isLoading, data,  error}]= useUpdateProductMutation()
    // const [login, {isError, isSuccess, isLoading, data,  error}]=useLoginMutation()
     const [add, {isError, isSuccess, isLoading, data,  error}] = useAddProductMutation()

    //  const  [delete, {isError, isSuccess, isLoading, data,  error}]= useDeleteProductMutation()
    //  const [login, {isError, isSuccess, isLoading, data,  error}]=useLoginMutation()

    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [discription, setDiscription] = useState("")
    const [imageUrl, setImageUrl] = useState("")
    const [category, setCategory] = useState("")
    // 
    return (
        <>
            <form>
                <input className="NameAdd" placeholder="הכנס שם מוצר" onChange={(e) => setName(e.target.value)}></input>
                <input className="NameAdd" placeholder=" הכנס מחיר מוצר " onChange={(e) => setPrice(e.target.value)}></input>
                <input className="NameAdd" placeholder="הכנס תאור מוצר" onChange={(e) => setDiscription(e.target.value)}></input>
                <input className="NameAdd" placeholder="הכנס קישור תמונה" onChange={(e) => setImageUrl(e.target.value)}></input>
                <input className="NameAdd" placeholder="הכנס קטגוריה" onChange={(e) => setCategory(e.target.value)}></input>
                <button onClick={()=>add({name, price, discription, imageUrl, category})}>הוסף</button>
                {/* <button onClick={()=>update({name, price, discription, imageUrl, category})}>עדכן</button> */}
                {/* <button onClick={delete({name})}>מחק</button> */}

           </form>

        </>)
}

export default Admin