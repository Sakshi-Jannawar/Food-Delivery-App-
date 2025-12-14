import React, { useEffect, useState } from 'react'
import { assets } from '../../assets'
import axios from 'axios'
import './Add.css'
import { toast } from 'react-toastify'

const Add = ({url}) => {

  const [image, setImage] = useState(false);
  const [data, setData] = useState({
    name:"",
    description:"",
    price:"",
    category:"salad"
  })

  const onChangeHeader=(event)=>{
    const name = event.target.name;
    const value = event.target.value;
    setData(data=>({...data, [name]:value}))
  }

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (!image) {
        toast.error('Please select an image');
        return;
      }
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('description', data.description);
      formData.append('price', Number(data.price));
      formData.append('category', data.category);
      formData.append('image', image);

      const response = await axios.post(`${url}/api/food/add`, formData);
      console.log('Response:', response.data);

      if (response.data.success) {
        setData({
          name: "",
          description: "",
          price: "",
          category: "salad",
        });
        setImage(false);
        toast.success("Product added successfully");
      } else {
        toast.error(response.data.message || "Product add failed");
      }
    } catch (err) {
      console.error('Add product failed:', err);
      const msg = err?.response?.data?.message || err?.message || 'Upload failed';
      toast.error(msg);
    }
  }

  useEffect(()=>{
    console.log(data)

  },[data])

  return (
    <div className="add">
      <form className="flex-col" onSubmit={onSubmitHandler}>
        <div className="add-img-uplode flex-col">
          <p>Uplode Image</p>
          <label htmlFor="image">
            <img src={image?URL.createObjectURL(image):assets.upload_area} alt="" />
          </label>
          <input name="image" accept="image/*" onChange={(e)=>{ setImage(e.target.files[0]); console.log('Selected image:', e.target.files[0]); }} type="file" id="image" hidden required/>
        </div>
        <div className="add-product-name flex-col">
          <p>Product Name</p>
          <input name="name" onChange={onChangeHeader} value={data.name} type="text" placeholder='Type here' required/>
        </div>

        <div className="add-product-description flex-col">
          <p>Product description</p>
          <textarea name="description" onChange={onChangeHeader} value={data.description} rows="6" placeholder='Write content here' required/>
        </div>

        <div className="add-product-price">
          <div className="add-product-category flex-col">
            <p>Product category</p>
            <select onChange={onChangeHeader} value={data.category} name="category" id="">
              <option value="Salad">Salad</option>
              <option value="Rolls">Rolls</option>
              <option value="Dessert">Dessert</option>
              <option value="Sandwhich">Sandwhich</option>
              <option value="Cake">Cake</option>
              <option value="Pure veg">Pure veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodels">Noodels</option>
            </select>
          </div>

            <div className="add-price flex-col">
              <p>Price</p>
              <input onChange={onChangeHeader} value={data.price} type="number" name="price" placeholder='$20'/>
            </div>

        </div> 

        <button type="submit" className="add-but">ADD</button>

      </form>
      
    </div>
  )
}

export default Add
