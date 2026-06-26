const form = document.getElementById("productForm");

// function onSubmitHandeler(event){
//   event.preventDefault();
//   console.log("this is product");
// }

form.addEventListener("submit",(e)=>{
  e.preventDefault();
  console.log("jhjhjhjhj");
  const productname = e.target.productName.value;

  const obj = {
    "productName":productname
  };

  axios.post("http://localhost:4000/product",obj)
  .then((res)=>{
    console.log(res);
  })
  .catch((err)=>{
    console.log(err)
  })
})