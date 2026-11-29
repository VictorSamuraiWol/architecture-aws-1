import styles from './PageThreeMulti.module.css'
import HeaderLogin from '../../Components/HeaderLogin'
import Header from '../../Components/Header'
import MultiMain from '../../Components/MultiMain'
import Loader from '../../Components/Loader'
import Footer from '../../Components/Footer'
import backgroundImage from '../../imgs/cloud-neon-vibe.png'
import { useContext, useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { DataContext } from '../../Components/DataContext'

function PageThreeMulti() {
        
    // const [optionThreeMultiNumberId, setOptionThreeMultiNumberId] = useState([]) // capturar o número e a ID da opção de múltipla escolha atual do componente MultiMain
    const [optNum1, setOptNum1] = useState('')
    const [optNum2, setOptNum2] = useState('')
    const [optNum3, setOptNum3] = useState('')
    const [optNum4, setOptNum4] = useState('')
    const [optNum5, setOptNum5] = useState('')
    const [optNum6, setOptNum6] = useState('')
    const [answerDescriptionDisplay, setAnswerDescriptionDisplay] = useState(styles.invisibleAnswerDescription)
    const [descriptionDisplay, setDescriptionDisplay] = useState(styles.invisibleDescription)

    // pegando as variáveis através do 'useContext' do componente 'DataContext'
    const { loading } = useContext(DataContext)

    // pegando a variável booleana para habilitar ou desabilitar tudo quando tiver conectado ou não com a api usando 'useOutletContext()' da página base e o número random da questão anterior que foi respondida
    const { activePageFormsQuestionsOptions, setActivePageFormsQuestionsOptions, setActivePageMain, setActivePageMulti, setActivePageDemo, setActivePageThreeMulti, 
        loginValidate, setActivePageInfo, setActivePageQuizBuilder, setActivePauseTimer, whatNextQuestion, whatNextOption } = useOutletContext()

    const [questionThreeMulti, setQuestionThreeMulti] = useState(whatNextQuestion)
    const [optionThreeMulti, setOptionThreeMulti] = useState(whatNextOption)

    useEffect(() => {
        setActivePageThreeMulti(true) // tornar a página ativa ao entrar na rota dela e desativa as demais
        
        setActivePageDemo(false)
        setActivePageMain(false)
        setActivePageMulti(false)
        setActivePageFormsQuestionsOptions(false)
        setActivePageInfo(false)
        setActivePageQuizBuilder(false)

        setActivePauseTimer(false) // desativa o pause do Timer ao mudar de página, retorna ao valor inicial

    }, [setActivePageThreeMulti, setActivePageDemo, setActivePageMain, setActivePageMulti, setActivePageFormsQuestionsOptions, setActivePageInfo, 
        setActivePageQuizBuilder, setActivePauseTimer])

    useEffect(() => {
        const randomNumbers = [] // armazena a lista de números randômicos para as opções

        // gerando um número para randomizar toda vez que renderizar
        while (randomNumbers.length < 6) { // o comprimento deve ser no máximo o número de opções disponíveis, neste caso '6'
            const random = Math.floor(Math.random() * 6)

            if (!randomNumbers.includes(random)) {
                randomNumbers.push(random)

            }

        }

        setOptNum1(randomNumbers[0])
        setOptNum2(randomNumbers[1])
        setOptNum3(randomNumbers[2])
        setOptNum4(randomNumbers[3])
        setOptNum5(randomNumbers[4])
        setOptNum6(randomNumbers[5])

    }, [])

    return(
        <div>
            <div
                id='allQuestionsMultiId' 
                className={styles.allQuestionsMultiClass} 
                key={questionThreeMulti.id}
            >
                {!loginValidate && 
                <>
                    <HeaderLogin />
                    <main className={styles.bgLogin}></main>

                </>}

                {/* background image */}
                {loginValidate && activePageFormsQuestionsOptions === false && 
                <img 
                    className={`backgroundImageClass ${styles.backgroundImage}`} 
                    src={backgroundImage} 
                    alt='backgoundIimage'
                />} 

                {loginValidate && 
                <>
                    {/* reutilizando os componentes da página Multi */}
                    <Header />

                    <MultiMain 
                        questionMulti={questionThreeMulti}
                        setQuestionMulti={setQuestionThreeMulti}
                        optionMulti={optionThreeMulti}
                        setOptionMulti={setOptionThreeMulti}
                        answerDescriptionDisplay={answerDescriptionDisplay}
                        setAnswerDescriptionDisplay={setAnswerDescriptionDisplay}
                        descriptionDisplay={descriptionDisplay}
                        setDescriptionDisplay={setDescriptionDisplay}
                        optNum1={optNum1}
                        optNum2={optNum2}
                        optNum3={optNum3}
                        optNum4={optNum4}
                        optNum5={optNum5}
                        optNum6={optNum6}
                    />
                
                </>}

                <Footer
                    question={questionThreeMulti}
                    option={optionThreeMulti}
                />
            
            </div>

            {loading && <Loader />}           
               
        </div>

    )
}

export default PageThreeMulti;
