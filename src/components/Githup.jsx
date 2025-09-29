import styled from "styled-components"


const Githup = () => {
    return (
        <div>
            <HeaderStyled>
                <h1>LOGO</h1>
                <input placeholder="email" type="text" />
                <button>Click</button>
            </HeaderStyled>
        </div>
    )
}

export default Githup

const HeaderStyled = styled.header`
    display: flex;

    border: 1px solid;
    color: red;
    background-color: green;
`