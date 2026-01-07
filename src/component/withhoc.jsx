const withhoc =(WrappButton)=> (props)=>{
 
 const clickme =()=>{
    alert("updatehoc")
 }
    return <WrappButton {...props} value={ clickme } />
} 

export default withhoc;