function Header(){
    let a = {
        backgroundColor : "black",
        color: "red",
        fontSize: "20px"
    }
    return(
        <>
        <h1 style={{color: "red"}}>This is Header</h1>
        <p style={a}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus, architecto!</p>
        </>
    )
}
export default Header;