function Header(){
    return(
        <div>
            <h1>Header</h1>
        </div>
    );
}

function Footer(){
    return(
        <div>
            <h1>Footer</h1>
        </div>
    );
}

function Main(){
    return(
        <div>
            <h1>Main</h1>
        </div>
    );
}

function Nesting({nameData, branchData}){
    console.log(nameData, branchData);
    return(
        <div>
        <Header />
        <Footer />
        <Main />
        </div>

    )
}

export default Nesting;