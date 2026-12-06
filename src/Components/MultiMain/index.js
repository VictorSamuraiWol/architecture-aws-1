import styles from './MultiMain.module.css'
import Question from '../Question'
import MultiOptions from './MultiOptions'
import ButtonAnswer from '../ButtonAnswer'
import ButtonNext from '../ButtonNext'
import AnswerDescription from '../AnswerDescription'
import MenuTools from '../MenuTools'
import ModalResults from '../Modal/ModalResults'
import PopupRepeatedAlternatives from '../Popups/PopupRepeatedAlternatives'
import PopupAlertMessage from '../Popups/PopupAlertMessage'
import { useContext, useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { DataContext } from '../DataContext'

function MultiMain({ 
    answerDescriptionDisplay, setAnswerDescriptionDisplay, descriptionDisplay, setDescriptionDisplay, questionMulti, setQuestionMulti, 
    optionMulti, setOptionMulti, optNum1, optNum2, optNum3, optNum4, optNum5, optNum6
}) {

    const [optionColorStyle] = useState(styles.optionColorMulti)
    const [optionValidateStyle] = useState(styles.optionValidate)
    const [optionInvalidateStyle] = useState(styles.optionInvalidate)
    const [inputColorStyle] = useState(styles.inputMultiOptions)
    const [inputValidateStyle] = useState(styles.inputValidate)
    const [inputInvalidateStyle] = useState(styles.inputInvalidate)
    const [captureValueMulti, setCaptureValueMulti] = useState([])
    const [activePopupRepeatedAlternativesMulti, setActivePopupRepeatedAlternativesMulti] = useState(false) // ativa o componente PopupRepeatedAlternatives na MultiMain
    const [deactiveAnswerBool, setDeactiveAnswerBool] = useState(false) // desativa a palavra 'true' das opções
    
    const { listUnicQuestionsContext, listMultiQuestionsContext, listThreeMultiQuestionsContext, listUnicOptionsContext, listMultiOptionsContext, 
        listThreeMultiOptionsContext, postApiUser, setPostApiUser } = useContext(DataContext)

    const { activePopupZeroTimerMultiAlert, setActivePopupZeroTimerMultiAlert, activePageMulti, activePageThreeMulti, questionAnswerButtonNextMultiAndThreeMulti, 
        setQuestionAnswerButtonNextMultiAndThreeMulti, setActivePauseTimer, zeroImage, listRemoveNumbersQuestions,setListRemoveNumbersQuestions, 
        setIndiceRandomList, setNewListNumbersQuestions, whatNextQuestion, setWhatNextQuestion, whatNextOption, setWhatNextOption, setActivateNavigateDefault, 
        setPathNavigate, optionNumberId, setOptionNumberId, activeSearchTools, questionFilter, optionFilter, setActiveSearchTools, currentUser, 
        listAnswerCorrectIncorrect, setListAnswerCorrectIncorrect, questionCorrect
    } = useOutletContext()

    const [itens, setItens] = useState('') // captura os itens corretos
    const [listCorrectAnswers, setListCorrectAnswers] = useState([]) // lista das respostas corretas
    const [answerMultiQuestionAlert, setAnswerMultiQuestionAlert] = useState(false) // ativa o componente PopupAlertMessage

    const [listAllQuestions] = useState([...listUnicQuestionsContext.map(q => q), ...listMultiQuestionsContext.map(q => q), ...listThreeMultiQuestionsContext.map(q => q)])

    const [listAllOptions] = useState([...listUnicOptionsContext.map(o => o), ...listMultiOptionsContext.map(o => o), ...listThreeMultiOptionsContext.map(o => o)])

    const [listAllNumbersQuestions] = useState([...listUnicQuestionsContext.map(q => q.questionNumber), ...listMultiQuestionsContext.map(q => q.questionNumber), ...listThreeMultiQuestionsContext.map(q => q.questionNumber)]) // lista de todos os números das questões

    const [activePopupCompleteAllQuestions, setActivePopupCompleteAllQuestions] = useState(false)

    useEffect(() => {
        setQuestionAnswerButtonNextMultiAndThreeMulti(false)

    }, [setQuestionAnswerButtonNextMultiAndThreeMulti])

    useEffect(() => {
        setDeactiveAnswerBool(false) // retorna a palavra 'true' das opções ao estado inicial

    }, [])

    useEffect(() => {
        if (activeSearchTools) {
            setWhatNextQuestion(questionFilter)
            setWhatNextOption([optionFilter.optionA, optionFilter.optionB, optionFilter.optionC, optionFilter.optionD, optionFilter.optionE, optionFilter.optionF].filter(o => o))
            setActiveSearchTools(false) // desativa a questão capturada pela pesquisa no menu, logo após renderizar a página, uma vez que foi utilizada

        } else {
            setQuestionMulti(whatNextQuestion)
            setOptionMulti(whatNextOption)

        }

    }, [setQuestionMulti, setOptionMulti, whatNextQuestion, setWhatNextQuestion, whatNextOption, setWhatNextOption, activeSearchTools, questionFilter, optionFilter, 
        setActiveSearchTools])

    useEffect(() => {
        if ((listRemoveNumbersQuestions.length === listAllNumbersQuestions.length) && (listRemoveNumbersQuestions.length !== 0 && listAllNumbersQuestions.length !==0)) {
            setActivePopupCompleteAllQuestions(true)

            setTimeout(() => {
                setListRemoveNumbersQuestions([]) // para dar tempo de habilitar o PopupCompleteAllQuestions

            }, 300)

        }

    }, [listRemoveNumbersQuestions, listAllNumbersQuestions, setListRemoveNumbersQuestions])

    // função utilizando PUT para alterar a lista de questões respondidas do usuário
    async function onSaveModalUser(listAnsweredQuestions) {
        const jsonBody = JSON.stringify({
            name: currentUser.name,
            password: currentUser.password,
            imageProfile: currentUser.imageProfile,
            allAnsweredQuestions: listAnsweredQuestions,
            id: currentUser.id  
        })
        await fetch(`http://localhost:3001/listUsers/${currentUser.id}`, {
        method: 'PUT',
        headers: {
            "Content-Type": "application/json"
        },
        body: jsonBody

        })
        .then((res) => res.json())
        .then((data) => {
            console.log(data)
            setPostApiUser(!postApiUser)

        }) 
        .catch((error) => {
            console.log(error)

        })
        
    }

    function nextNewQuestion(activePopupDelete, number) {
        let listNumbers = listAllNumbersQuestions
        let listRemove = listRemoveNumbersQuestions
        let remove = []
        let newList = listNumbers.filter(n => !listRemove.includes(n))
        let indiceRandom = Math.floor(Math.random() * newList.length)
        let tags
        let tagFilter

        if (!activePopupDelete && !questionAnswerButtonNextMultiAndThreeMulti) { // verifica se a questão já foi respondida antes de mudar de questão
            setAnswerMultiQuestionAlert(true)

        } else {
            remove.push(newList[indiceRandom])
    
            let question = listAllQuestions.filter(q => number ? 
                q.questionNumber !== number && q.questionNumber === `${newList[indiceRandom]}` // retirar o número da questão que foi deletado no MenuTools
                : 
                q.questionNumber === `${newList[indiceRandom]}`)[0]

            let option = listAllOptions.filter(o => number ? 
                o.optionNumber !== number && o.optionNumber === `${newList[indiceRandom]}` // retirar o número da opção que foi deletado no MenuTools
                :
                o.optionNumber === `${newList[indiceRandom]}`)[0]
            
            // capturar as variáveis para serem guardadas na página base
            setListRemoveNumbersQuestions(prev => [...prev, remove[0]])
            setIndiceRandomList(indiceRandom)
            setNewListNumbersQuestions(newList)
            setWhatNextQuestion(question) // capturar a questão
            setWhatNextOption([option.optionA, option.optionB, option.optionC, option.optionD, option.optionE, option.optionF].filter(o => o)) // capturar a lista de opções
            setOptionNumberId([option.optionNumber, option.id])
    
            if (question) {
                // fitrar pelas tags
                tags = question.tags
                tagFilter = tags?.filter(tag => tag === 'demo' || tag === 'main' || tag === 'multi' || tag === 'threeMulti')[0] // filtra as tags descritas
        
                if (tagFilter === 'main') {
                    setActivateNavigateDefault(true)
                    setPathNavigate('/page-main')
        
                } else if (tagFilter === 'multi') {
                    setActivateNavigateDefault(true)
                    setPathNavigate('/page-multi')
        
                    if (activePageMulti) { // se tiver na mesma página atualizar por aqui
                        setQuestionMulti(question) 
                        setOptionMulti(option)
        
                        // torna invisível a resposta e a descrição ao trocar de questão
                        setAnswerDescriptionDisplay(styles.invisibleAnswerDescription)
                        setDescriptionDisplay(styles.invisibleDescription)
        
                    }
        
                } else if (tagFilter === 'threeMulti') {
                    setActivateNavigateDefault(true)
                    setPathNavigate('/page-three-multi')
        
                    if (activePageThreeMulti) { // se tiver na mesma página atualizar por aqui
                        setQuestionMulti(question) 
                        setOptionMulti(option)
        
                        // torna invisível a resposta e a descrição ao trocar de questão
                        setAnswerDescriptionDisplay(styles.invisibleAnswerDescription) 
                        setDescriptionDisplay(styles.invisibleDescription)
        
                    }
        
                }
        
                setActivePauseTimer(false) // desativa o pause do Timer ao mudar de página retornando ao valor inicial, pois ao respoder ele sempre pausa

                setListAnswerCorrectIncorrect((prev) => [...prev, {number: questionMulti.questionNumber, correct: questionCorrect}]) // atualizar a lista de questões respondidas (número e se esta correta ou errada)

                if (listAnswerCorrectIncorrect.filter(q => q.number === questionMulti.questionNumber)[0]) { // se a questão já foi respondida antes será substituída pela nova resposta para não ter duplicação
                    const orderlyWithoutRepeated = [...listAnswerCorrectIncorrect.filter(q => q.number !== questionMulti.questionNumber), {number: questionMulti.questionNumber, correct: questionCorrect}]
                        .sort((a, b) => Number(a.number) - Number(b.number))

                    onSaveModalUser(orderlyWithoutRepeated)

                } else { // se não houver repetidas adiciona sem duplicação
                    const orderly = [...listAnswerCorrectIncorrect, {number: questionMulti.questionNumber, correct: questionCorrect}].sort((a, b) => Number(a.number) - Number(b.number))
    
                    onSaveModalUser(orderly)

                }

            }

        }

    }

    return (
        <div className={styles.multiMain}>
            {((questionMulti && optionMulti.length === 0) || (!questionMulti && optionMulti.length > 0)) && // imagem zero irá aparecer se não tiver pergunta e opção correspondente
                <img src={zeroImage} alt='zero-image' className={styles.zeroImg} />
            }

            {questionMulti && optionMulti.length > 0 && 
            <>
                <div className={styles.containerTextTitle}>
                    <h1 className={styles.textTitle}>Architecture Questions - Randomly</h1>
                </div>
                
                <div className={styles.containerQuestionMenuTools}>
                    <Question
                        question={questionMulti.questionText}
                        questionNumber={questionMulti.questionNumber}
                        questionMulti={questionMulti}           
                    />

                    <MenuTools
                        questionMulti={questionMulti}
                        setQuestionMulti={setQuestionMulti}
                        optionMulti={optionMulti}
                        setOptionMulti={setOptionMulti}
                        optionNumberId={optionNumberId}
                        setAnswerDescriptionDisplay={setAnswerDescriptionDisplay}
                        setDescriptionDisplay={setDescriptionDisplay}
                        nextNewQuestion={nextNewQuestion}              
                    />
                
                </div>
            
                <MultiOptions
                    optionColorStyle={optionColorStyle}
                    inputColorStyle={inputColorStyle}
                    setCaptureValueMulti={setCaptureValueMulti}
                    captureValueMulti={captureValueMulti}
                    optionMulti={optionMulti}
                    optNum1={optNum1}
                    optNum2={optNum2}
                    optNum3={optNum3}
                    optNum4={optNum4}
                    optNum5={optNum5}
                    optNum6={optNum6}
                    deactiveAnswerBool={deactiveAnswerBool}
                />

                <ButtonAnswer            
                    answerDescriptionDisplay={answerDescriptionDisplay}
                    setAnswerDescriptionDisplay={setAnswerDescriptionDisplay}
                    descriptionDisplay={descriptionDisplay}
                    setDescriptionDisplay={setDescriptionDisplay}
                    answer1={questionMulti.correctAnswer1}
                    answer2={questionMulti.correctAnswer2}
                    answer3={questionMulti.correctAnswer3}
                    setListCorrectAnswers={setListCorrectAnswers}
                    optionValidateStyle={optionValidateStyle}
                    optionInvalidateStyle={optionInvalidateStyle}
                    optionColorStyle={optionColorStyle}
                    inputColorStyle={inputColorStyle}
                    inputValidateStyle={inputValidateStyle}
                    inputInvalidateStyle={inputInvalidateStyle}
                    captureValueMulti={captureValueMulti}
                    optionMulti={optionMulti}
                    setQuestionAnswerButtonNextMultiAndThreeMulti={setQuestionAnswerButtonNextMultiAndThreeMulti}
                    activePopupRepeatedAlternativesMulti={activePopupRepeatedAlternativesMulti}
                    setActivePopupRepeatedAlternativesMulti={setActivePopupRepeatedAlternativesMulti}
                    setItens={setItens}
                    setDeactiveAnswerBool={setDeactiveAnswerBool}
                />

                <AnswerDescription
                    questionMulti={questionMulti}
                    listCorrectAnswers={listCorrectAnswers}
                    iconDescription={questionMulti.iconDescription}
                    description={questionMulti.description}
                    answerDescriptionDisplay={answerDescriptionDisplay}
                    setAnswerDescriptionDisplay={setAnswerDescriptionDisplay}
                    descriptionDisplay={descriptionDisplay}
                    setDescriptionDisplay={setDescriptionDisplay}
                    itens={itens}             
                />

                <ButtonNext
                    onClick={nextNewQuestion}
                    questionAnswerButtonNextMultiAndThreeMulti={questionAnswerButtonNextMultiAndThreeMulti}
                />

                <ModalResults />

                <div className={styles.containerPopups}>
                    {/* PopupRepeatedAlternatives */}
                    {activePopupRepeatedAlternativesMulti === true && 
                        <PopupRepeatedAlternatives 
                            specificStyles={styles.popupRepeatedMulti} 
                            textPopup={"There are duplicate alternatives and answers. Please, before answering, update the alternatives and answers in the Menu so that each one is unique, and then proceed with your response."}
                            activePopup={setActivePopupRepeatedAlternativesMulti}
                        />
                    }

                    {/* {PopupAlertMessage} */}
                    {answerMultiQuestionAlert &&
                        <PopupAlertMessage 
                            text="Oops!!! Please answer the question before moving on to the next one!"
                            activePopup={setAnswerMultiQuestionAlert}
                            specificStyles={styles.popupAlertMessage}
                        />
                    }

                    {activePopupZeroTimerMultiAlert && 
                        <PopupAlertMessage 
                            text='Oops! Time is up! Please pay attention to the exam time limit.' 
                            specificStyles={styles.popupAlertMessage}
                            activePopup={setActivePopupZeroTimerMultiAlert}
                        />
                    }

                    {activePopupCompleteAllQuestions &&
                        <PopupAlertMessage 
                            text={'Last question. Restarting after this one.'}
                            activePopup={setActivePopupCompleteAllQuestions}
                            specificStyles={styles.popupAlertMessage}
                        />
                    }

                </div>

            </>}
                       
        </div>
    )
}

export default MultiMain;
