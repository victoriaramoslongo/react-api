import { useEffect, useState } from "react"

const Adicionar= () => {

    const [titulo, setTitulo] = useState('')
    const [texto, setTexto] = useState('')
    const [carregando, setCarregando] = useState(true)

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {titulo, texto}

            try {
                const response = await fetch('http://127.0.0.1:8000/notas', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                  });

                if(!resposta.ok){
                    throw new Error(`Erro no fetch: ${resposta.status}`)
                }
            
                

                const resultado = await resposta.json()
            } catch (erro){
                throw new Error(`Erro yosoisuiis`)
            } 

            
        
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Titulo" value={titulo} onChange={(e) => setTitulo(e.target.value)}/>
            <input type="text" placeholder="Texto" value={texto} onChange={(e) => setTexto(e.target.value)}/>
            <button type="submit">Adicionar informações</button>
        </form>
    )
    }


export default Adicionar;