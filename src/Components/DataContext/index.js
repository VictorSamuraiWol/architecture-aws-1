import styles from './DataContext.module.css'
import { createContext, useEffect, useState } from 'react'

export const DataContext = createContext() // criando um contexto

export default function DataProvider({ children }) {
    
    //colocando todas as variáveis que precisam utilizar os dados do backend neste contexto, podendo utilizar todas as variáveis em qualquer lugar do projeto através do 'useContext' 
    const [listUsers, setListUsers] = useState('')

    const [listUnicQuestionsContext, setListUnicQuestionsContext] = useState([])
    const [listUnicQuestionsContextLength, setListUnicQuestionsContextLength] = useState(null)
    const [listUnicOptionsContext, setListUnicOptionsContext] = useState([])
    const [listUnicOptionsContextLength, setListUnicOptionsContextLength] = useState(null)

    const [listMultiQuestionsContext, setListMultiQuestionsContext] = useState([])
    const [listMultiQuestionsContextLength, setListMultiQuestionsContextLength] = useState(null)
    const [listMultiOptionsContext, setListMultiOptionsContext] = useState([])
    const [listMultiOptionsContextLength, setListMultiOptionsContextLength] = useState(null)

    const [listThreeMultiQuestionsContext, setListThreeMultiQuestionsContext] = useState([])
    const [listThreeMultiQuestionsContextLength, setListThreeMultiQuestionsContextLength] = useState(null)
    const [listThreeMultiOptionsContext, setListThreeMultiOptionsContext] = useState([])
    const [listThreeMultiOptionsContextLength, setListThreeMultiOptionsContextLength] = useState(null)

    const [loading, setLoading] = useState(false)

    const [getApi, setGetApi] = useState(false)
    const [postApi, setPostApi] = useState(false)
    const [putApi, setPutApi] = useState(false)
    const [deleteApi, setDeleteApi] = useState(false)

    const [getApiUser, setGetApiUser] = useState(false)
    const [postApiUser, setPostApiUser] = useState(false)

    const [ableDisableMenuTools, setAbleDisableMenuTools] = useState(styles.menuIcons) // capturando o estilo habilitado do menu inicialmente, usando contexto para que ele não restorne ao valor inicial, mesmo mudando de questão

    // Static Users
    const [staticListUsers] = useState([
        {
            "name": "Example",
            "password": "Example",
            "imageProfile": "none",
            "allAnsweredQuestions": [],
            "id": "0"
        }

    ])

    // questão inicial estática
    const [questionDemo] = useState({
        "questionText": "A leading online gaming company is migrating its flagship application to AWS Cloud for delivering its online games to users across the world. The company would like to use a Network Load Balancer to handle millions of requests per second. The engineering team has provisioned multiple instances in a public subnet and specified these instance IDs as the targets for the NLB. As a solutions architect, can you help the engineering team understand the correct routing mechanism for these target instances?",
        "correctAnswer": "Traffic is routed to instances using the primary private IP address specified in the primary network interface for the instance.",
        "iconDescription": "",
        "imageDescription": "",
        "imageQuestion": "",
        "description": "A Network Load Balancer functions at the fourth layer of the Open Systems Interconnection (OSI) model. It can handle millions of requests per second. After the load balancer receives a connection request, it selects a target from the target group for the default rule. It attempts to open a TCP connection to the selected target on the port specified in the listener configuration. Request Routing and IP Addresses - If you specify targets using an instance ID, traffic is routed to instances using the primary private IP address specified in the primary network interface for the instance. The load balancer rewrites the destination IP address from the data packet before forwarding it to the target instance. If you specify targets using IP addresses, you can route traffic to an instance using any private IP address from one or more network interfaces. This enables multiple applications on an instance to use the same port. Note that each network interface can have its security group. The load balancer rewrites the destination IP address before forwarding it to the target.",
        "questionNumber": "0",
        "id": "0",
        "tags": ["demo"]
    })

    // opção inicial estática
    const [optionDemo] = useState([
        "Traffic is routed to instances using the primary elastic IP address specified in the primary network interface for the instance.",
        "Traffic is routed to instances using the instance ID specified in the primary network interface for the instance.",
        "Traffic is routed to instances using the primary private IP address specified in the primary network interface for the instance.",
        "Traffic is routed to instances using the primary public IP address specified in the primary network interface for the instance.",
        ""
    ])

    useEffect(() => {
        // dados dos usuários
        const fetchDataUsers = async () => {
            try {
                setLoading(true) // habilitar o loading
                const res = await fetch("http://localhost:3001/listUsers")
                const data = await res.json() 

                if (!data) {
                    throw new Error("Dados inválidos")

                } else {
                    setListUsers(data.filter(e => e.name && e.password))             
                    setLoading(false) // desabilitar o loading

                }
            
            } catch (error) {
                console.error('Error fetching users:', error)                          
                setLoading(false) // desabilitar o loading 

            }
        
        }

        fetchDataUsers()

    }, [getApiUser, postApiUser])

    useEffect(() => {
        // dados da questão main
        const fetchData1 = async () => {
            try {
                setLoading(true) // habilitar o loading
                const res = await fetch("http://localhost:3001/listQuestionsMain")
                const data = await res.json() 

                if (!data) {
                    throw new Error("Dados inválidos")

                } else {
                    setListUnicQuestionsContext(data.filter(e => e.questionText && e.correctAnswer && e.description && e.questionNumber && e.tags)) // capturando os dados do backend
                    setListUnicQuestionsContextLength(data.filter(e => e.questionText && e.correctAnswer && e.description && e.questionNumber).length) // capturando o comprimento dos dados do backend                
                    setLoading(false) // desabilitar o loading

                }
            
            } catch (error) {
                console.error('Error fetching questions:', error)                          
                setLoading(false) // desabilitar o loading 

            }
        
        }

        fetchData1()

        // dados da opção main
        const fetchData2 = async () => {
            try {                
                setLoading(true) // habilitar o loading
                const res = await fetch("http://localhost:3001/listOptionsMain")
                const data = await res.json() 
                
                if (!data) {
                    throw new Error("Dados inválidos")

                } else {
                    setListUnicOptionsContext(data.filter(e => e.optionA && e.optionB && e.optionC && e.optionD)) // capturando os dados do backend
                    setListUnicOptionsContextLength(data.filter(e => e.optionA && e.optionB && e.optionC && e.optionD).length) // capturando o comprimento dos dados do backend
                    setLoading(false) // desabilitar o loading

                }  
    
            } catch (error) {
                console.error('Error fetching options:', error)                               
                setLoading(false) // desabilitar o loading

            }

        } 

        fetchData2()

        // dados da questão multi
        const fetchData3 = async () => {
            try {                
                setLoading(true) // habilitar o loading
                const res = await fetch("http://localhost:3001/listQuestionsMulti")
                const data = await res.json()

                if (!data) {
                    throw new Error("Dados inválidos")
                    
                } else {
                    setListMultiQuestionsContext(data.filter(e => e.questionText && e.correctAnswer1 && e.correctAnswer2 && e.description && e.questionNumber && e.tags)) // capturando os dados do backend
                    setListMultiQuestionsContextLength(data.filter(e => e.questionText && e.correctAnswer1 && e.correctAnswer2 && e.description && e.questionNumber).length) // capturando o comprimento dos dados do backend                           
                    setLoading(false) // desabilitar o loading

                }   

            } catch (error) {
                console.log('Error fetching questions:', error)                            
                setLoading(false) // desabilitar o loading 
                
            }

        }

        fetchData3()

        // dados da opção multi
        const fetchData4 = async () => {
            try {                
                setLoading(true) // habilitar o loading
                const res = await fetch("http://localhost:3001/listOptionsMulti")
                const data = await res.json()

                if (!data) {
                    throw new Error("Dados inválidos")

                } else {
                    setListMultiOptionsContext(data.filter(e => e.optionA && e.optionB && e.optionC && e.optionD)) // capturando os dados do backend
                    setListMultiOptionsContextLength(data.filter(e => e.optionA && e.optionB && e.optionC && e.optionD).length) // capturando o comprimento dos dados do backend
                    setLoading(false) // desabilitar o loading
                
                }       
                
            } catch (error) {
                console.log('Error fetching questions:', error)                         
                setLoading(false) // desabilitar o loading
                
            }

        }

        fetchData4()

        // dados da questão threeMulti
        const fetchData5 = async () => {
            try {                
                setLoading(true) // habilitar o loading
                const res = await fetch("http://localhost:3001/listQuestionsThreeMulti")
                const data = await res.json()

                if (!data) {
                    throw new Error("Dados inválidos")
                    
                } else {
                    setListThreeMultiQuestionsContext(data.filter(e => e.questionText && e.correctAnswer1 && e.correctAnswer2 && e.correctAnswer3 && e.description && e.questionNumber && e.tags)) // capturando os dados do backend
                    setListThreeMultiQuestionsContextLength(data.filter(e => e.questionText && e.correctAnswer1 && e.correctAnswer2 && e.correctAnswer3 && e.description && e.questionNumber).length) // capturando o comprimento dos dados do backend                          
                    setLoading(false) // desabilitar o loading

                }   

            } catch (error) {
                console.log('Error fetching questions:', error)                            
                setLoading(false) // desabilitar o loading 
                
            }

        }

        fetchData5()

        // dados da opção threeMulti
        const fetchData6 = async () => {
            try {                
                setLoading(true) // habilitar o loading
                const res = await fetch("http://localhost:3001/listOptionsThreeMulti")
                const data = await res.json()

                if (!data) {
                    throw new Error("Dados inválidos")

                } else {
                    setListThreeMultiOptionsContext(data.filter(e => e.optionA && e.optionB && e.optionC && e.optionD && e.optionE && e.optionF)) // capturando os dados do backend
                    setListThreeMultiOptionsContextLength(data.filter(e => e.optionA && e.optionB && e.optionC && e.optionD && e.optionE && e.optionF).length) // capturando o comprimento dos dados do backend
                    setLoading(false) // desabilitar o loading
                
                }       
                
            } catch (error) {
                console.log('Error fetching options:', error)                         
                setLoading(false) // desabilitar o loading
                
            }

        }

        fetchData6()

    }, [getApi, postApi, putApi, deleteApi])
   
    return (        
        <DataContext.Provider
            value={{
                staticListUsers,
                listUsers,
                questionDemo,
                optionDemo,
                listUnicQuestionsContext,
                listUnicQuestionsContextLength,
                listUnicOptionsContext,
                listUnicOptionsContextLength,
                listMultiQuestionsContext,
                listMultiQuestionsContextLength,
                listMultiOptionsContext,
                listMultiOptionsContextLength,
                listThreeMultiQuestionsContext,
                listThreeMultiQuestionsContextLength,
                listThreeMultiOptionsContext,
                listThreeMultiOptionsContextLength,
                loading,
                setLoading,
                getApiUser, 
                setGetApiUser,
                postApiUser, 
                setPostApiUser,
                getApi, 
                setGetApi,
                postApi,
                setPostApi,
                putApi,
                setPutApi,
                deleteApi,
                setDeleteApi,
                ableDisableMenuTools,
                setAbleDisableMenuTools
            }}
        >
            {children}

        </DataContext.Provider> 

    )

}
