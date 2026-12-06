import styles from './Main.module.css'
import Question from '../Question'
import Options from './Options'
import ButtonAnswer from '../ButtonAnswer'
import ButtonNext from '../ButtonNext'
import AnswerDescription from '../AnswerDescription'
import MenuTools from '../MenuTools'
import ModalResults from '../Modal/ModalResults'
import PopupRepeatedAlternatives from '../Popups/PopupRepeatedAlternatives'
import PopupAlertMessage from '../Popups/PopupAlertMessage'
import { useContext, useEffect, useState } from 'react'
import { DataContext } from '../DataContext'
import { useOutletContext } from 'react-router-dom'

function Main({ 
    answerDescriptionDisplay, setAnswerDescriptionDisplay, descriptionDisplay, setDescriptionDisplay, questionMain, setQuestionMain, 
    optionMain, setOptionMain, optNum1, optNum2, optNum3, optNum4, optNum5, activePageDemo, activePageMain
}) {

    // pegando as variáveis através do 'useContext' do componente 'DataContext'
    const { listUnicQuestionsContext, listUnicQuestionsContextLength, listUnicOptionsContext, listMultiQuestionsContext, listMultiQuestionsContextLength, 
        listMultiOptionsContext, listThreeMultiQuestionsContext, listThreeMultiQuestionsContextLength, listThreeMultiOptionsContext,
        postApiUser, setPostApiUser
        } = useContext(DataContext)

    const { activePopupZeroTimerMainAlert, setActivePopupZeroTimerMainAlert, questionAnswerButtonNextMain, setQuestionAnswerButtonNextMain, 
        setActivePauseTimer, zeroImage, listRemoveNumbersQuestions, setListRemoveNumbersQuestions, setActivateNavigateDefault, setPathNavigate,
        setNewListNumbersQuestions, setIndiceRandomList, whatNextQuestion, setWhatNextQuestion, whatNextOption, setWhatNextOption, optionNumberId, 
        setOptionNumberId, activeSearchTools, questionFilter, optionFilter, setActiveSearchTools, currentUser, listAnswerCorrectIncorrect, 
        setListAnswerCorrectIncorrect, questionCorrect } = useOutletContext()

    const [captureValue, setCaptureValue] = useState('')
    const [optionColorStyle] = useState(styles.optionColorMain)
    const [optionValidateStyle] = useState(styles.optionValidate)
    const [optionInvalidateStyle] = useState(styles.optionInvalidate)
    const [inputColorStyle] = useState(styles.inputOptions)
    const [inputValidateStyle] = useState(styles.inputValidate)
    const [inputInvalidateStyle] = useState(styles.inputInvalidate)
    const [activePopupRepeatedAlternativesMain, setActivePopupRepeatedAlternativesMain] = useState(false) // ativa o componente PopupRepeatedAlternatives na Main
    const [answerMainQuestionAlert, setAnswerMainQuestionAlert] = useState(false) // ativa o componente PopupAlertMessage
    const [noDataAlert, setNoDataAlert] = useState(false) // ativa o componente PopupAlertMessage 
    const [repeatedIdsList, setRepeatedIdsList] = useState(false) // ativa o componente PopupAlertMessage
    const [repeatedNumbersList, setRepeatedNumbersList] = useState(false) // ativa o componente PopupAlertMessage

    const [item, setItem] = useState('') // captura o item correto
    
    const [listAllIdsQuestions] = useState([...listUnicQuestionsContext.map(q => q.id), ...listMultiQuestionsContext.map(q => q.id), ...listThreeMultiQuestionsContext.map(q => q.id)])
    
    const [listAllIdsOptions] = useState([...listUnicOptionsContext.map(o => o.id), ...listMultiOptionsContext.map(o => o.id), ...listThreeMultiOptionsContext.map(o => o.id)])
    
    const [listAllQuestions] = useState([...listUnicQuestionsContext.map(q => q), ...listMultiQuestionsContext.map(q => q), ...listThreeMultiQuestionsContext.map(q => q)])

    const [listAllOptions] = useState([...listUnicOptionsContext.map(o => o), ...listMultiOptionsContext.map(o => o), ...listThreeMultiOptionsContext.map(o => o)])

    const [listAllNumbersQuestions] = useState([...listUnicQuestionsContext.map(q => q.questionNumber), ...listMultiQuestionsContext.map(q => q.questionNumber), ...listThreeMultiQuestionsContext.map(q => q.questionNumber)]) // lista de todos os números das questões

    const [listAllNumbersOptions] = useState([...listUnicOptionsContext.map(o => o.optionNumber), ...listMultiOptionsContext.map(o => o.optionNumber), ...listThreeMultiOptionsContext.map(o => o.optionNumber)])

    const [activePopupCompleteAllQuestions, setActivePopupCompleteAllQuestions] = useState(false)

    useEffect(() => {
        setQuestionAnswerButtonNextMain(false)

    }, [setQuestionAnswerButtonNextMain])

    useEffect(() => {
        if (activeSearchTools) {
            setWhatNextQuestion(questionFilter)
            setWhatNextOption([optionFilter.optionA, optionFilter.optionB, optionFilter.optionC, optionFilter.optionD, optionFilter.optionE, optionFilter.optionF].filter(o => o))
            setActiveSearchTools(false) // desativa a questão capturada pela pesquisa no menu, logo após renderizar a página, uma vez que foi utilizada

        } else {
            setQuestionMain && setQuestionMain(whatNextQuestion)
            setOptionMain && setOptionMain(whatNextOption)

        }

    }, [setQuestionMain, setOptionMain, whatNextQuestion, setWhatNextQuestion, whatNextOption, setWhatNextOption, activeSearchTools, questionFilter, optionFilter, 
        setActiveSearchTools])

    useEffect(() => {
        if ((listRemoveNumbersQuestions.length === listAllNumbersQuestions.length) && (listRemoveNumbersQuestions.length !== 0 && listAllNumbersQuestions.length !==0)) {
            setActivePopupCompleteAllQuestions(true)

            setTimeout(() => {
                setListRemoveNumbersQuestions([]) // para dar tempo de habilitar o PopupCompleteAllQuestions

            }, 300)

        }

    }, [listRemoveNumbersQuestions, listAllNumbersQuestions, setListRemoveNumbersQuestions])

    function repeatedIdsNumbers(idsQuestions, idsOptions) { // função que verifica se existem IDs repetidos no banco de dados
        const countQuestions = {};
        const countOptions = {};


        idsQuestions.forEach(n => {
            countQuestions[n] = (countQuestions[n] || 0) + 1;

        })

        idsOptions.forEach(n => {
            countOptions[n] = (countOptions[n] || 0) + 1;

        })

        const repetedsQuestions = Object.keys(countQuestions)
            .filter(n => countQuestions[n] > 1)
            .map(Number) // mesma coisa de .map((n) => Number(n))

        const repetedsOptions = Object.keys(countOptions)
            .filter(n => countOptions[n] > 1)
            .map(Number) // mesma coisa de .map((n) => Number(n))

        const repetedsList = [...repetedsQuestions, ...repetedsOptions]

        return repetedsList

    }

    function uniqueIds() {
        const newSetList = [...new Set(repeatedIdsNumbers(listAllIdsQuestions, listAllIdsOptions))] // tirar as repetições

        const sortNewSetList = [...newSetList].sort((a, b) => a - b) // deixar em ordem crescente

        return sortNewSetList

    }

    function uniqueNumbers() {
        const newSetList = [...new Set(repeatedIdsNumbers(listAllNumbersQuestions, listAllNumbersOptions))] // tirar as repetições

        const sortNewSetList = [...newSetList].sort((a, b) => a - b) // deixar em ordem crescente

        return sortNewSetList

    }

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

        if (activePageDemo && !listUnicQuestionsContextLength && !listMultiQuestionsContextLength && !listThreeMultiQuestionsContextLength && !activePopupDelete) { // verificado na página Demo
            setNoDataAlert(true)

        } else if (!activePopupDelete && repeatedIdsNumbers(listAllIdsQuestions, listAllIdsOptions).length > 0) { // utilizando a função que checa as IDs das questões e opções, verificado na página Demo
            setRepeatedIdsList(true)
        
        } else if (!activePopupDelete && repeatedIdsNumbers(listAllNumbersQuestions, listAllNumbersOptions).length > 0) { // utilizando a função que checa os números das questões e opções, verificado na página Demo
            setRepeatedNumbersList(true)

        } else if (!activePopupDelete && !questionAnswerButtonNextMain) { // verifica se a questão já foi respondida antes de mudar de questão
            setAnswerMainQuestionAlert(true)
    
        } else {
            remove.push(newList[indiceRandom])

            const question = listAllQuestions.filter(q => number ? 
                q.questionNumber !== number && q.questionNumber === `${newList[indiceRandom]}` // retirar o número da questão que foi deletado no MenuTools
                : 
                q.questionNumber === `${newList[indiceRandom]}`)[0]

            const option = listAllOptions.filter(o => number ? 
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
    
                    if (activePageMain) { // se tiver na mesma página atualizar por aqui
                        setQuestionMain(question)
                        setOptionMain(option)
    
                        // torna invisível a resposta e a descrição ao trocar de questão
                        setAnswerDescriptionDisplay(styles.invisibleAnswerDescription)
                        setDescriptionDisplay(styles.invisibleDescription)
    
                    }
    
                } else if (tagFilter === 'multi') {
                    setActivateNavigateDefault(true)
                    setPathNavigate('/page-multi')
    
                } else if (tagFilter === 'threeMulti') {
                    setActivateNavigateDefault(true)
                    setPathNavigate('/page-three-multi')
    
                }
    
                setActivePauseTimer(false) // desativa o pause do Timer ao mudar de página retornando ao valor inicial, pois ao respoder ele sempre pausa

                setListAnswerCorrectIncorrect((prev) => [...prev, {number: questionMain.questionNumber, correct: questionCorrect}]) // atualizar a lista de questões respondidas (número e se esta correta ou errada)

                if (listAnswerCorrectIncorrect.filter(q => q.number === questionMain.questionNumber)[0]) { // se a questão já foi respondida antes será substituída pela nova resposta para não ter duplicação
                    const orderlyWithoutRepeated = [...listAnswerCorrectIncorrect.filter(q => q.number !== questionMain.questionNumber), {number: questionMain.questionNumber, correct: questionCorrect}]
                        .sort((a, b) => Number(a.number) - Number(b.number))

                    onSaveModalUser(orderlyWithoutRepeated)

                } else { // se não houver repetidas adiciona sem duplicação
                    const orderly = [...listAnswerCorrectIncorrect, {number: questionMain.questionNumber, correct: questionCorrect}].sort((a, b) => Number(a.number) - Number(b.number))
    
                    onSaveModalUser(orderly)

                }

            }

        }

    }

    return(
        <div className={styles.main}>
            {((questionMain && optionMain.length === 0) || (!questionMain && optionMain.length > 0)) && // imagem zero irá aparecer se não tiver pergunta e opção correspondente
                <img src={zeroImage} alt='zero-image' className={styles.zeroImg} />
            }

            {questionMain && optionMain.length > 0 && 
            <>
                <div className={styles.containerTextTitle}>
                    <h1 className={styles.textTitle}>Architecture Questions - Randomly</h1>
                </div>

                <div className={styles.containerQuestionMenuTools}>
                    <Question
                        questionMain={questionMain} 
                        question={questionMain.questionText}
                        questionNumber={questionMain.questionNumber}
                    />

                    <MenuTools 
                        questionMain={questionMain} 
                        setQuestionMain={setQuestionMain} 
                        optionMain={optionMain}
                        setOptionMain={setOptionMain}           
                        optionNumberId={optionNumberId}
                        setAnswerDescriptionDisplay={setAnswerDescriptionDisplay}
                        setDescriptionDisplay={setDescriptionDisplay}
                        nextNewQuestion={nextNewQuestion}
                    />

                </div>

                <Options
                    optionColorStyle={optionColorStyle}
                    inputColorStyle={inputColorStyle}   
                    setCaptureValue={setCaptureValue}
                    optionMain={optionMain}
                    optNum1={optNum1}
                    optNum2={optNum2}
                    optNum3={optNum3}
                    optNum4={optNum4}
                    optNum5={optNum5}
                />
        
                <ButtonAnswer            
                    answerDescriptionDisplay={answerDescriptionDisplay}
                    setAnswerDescriptionDisplay={setAnswerDescriptionDisplay}
                    descriptionDisplay={descriptionDisplay}
                    answer={questionMain.correctAnswer}
                    optionColorStyle={optionColorStyle}
                    optionValidateStyle={optionValidateStyle}
                    optionInvalidateStyle={optionInvalidateStyle}
                    inputColorStyle={inputColorStyle}
                    inputValidateStyle={inputValidateStyle}
                    inputInvalidateStyle={inputInvalidateStyle}                      
                    captureValue={captureValue}
                    optionMain={optionMain}
                    optNum1={optNum1}
                    optNum2={optNum2}
                    optNum3={optNum3}
                    optNum4={optNum4}
                    optNum5={optNum5}
                    setQuestionAnswerButtonNextMain={setQuestionAnswerButtonNextMain}
                    activePopupRepeatedAlternativesMain={activePopupRepeatedAlternativesMain}
                    setActivePopupRepeatedAlternativesMain={setActivePopupRepeatedAlternativesMain}
                    setItem={setItem}
                />

                <AnswerDescription
                    questionMain={questionMain}
                    answer={questionMain.correctAnswer}
                    iconDescription={questionMain.iconDescription}
                    description={questionMain.description}
                    answerDescriptionDisplay={answerDescriptionDisplay}
                    descriptionDisplay={descriptionDisplay}
                    setDescriptionDisplay={setDescriptionDisplay}
                    item={item}
                />

                <ButtonNext
                    onClick={nextNewQuestion}
                    questionAnswerButtonNextMain={questionAnswerButtonNextMain}
                />
            
                <ModalResults />

                <div className={styles.containerPopups}>          
                    {/* PopupRepeatedAlternatives */}
                    {activePopupRepeatedAlternativesMain && 
                        <PopupRepeatedAlternatives 
                            specificStyles={styles.popupRepeatedMain} 
                            textPopup={"There are duplicate alternatives. Please, before answering, update the alternatives in the Menu so that each one is unique, and then proceed with your response."} 
                            activePopup={setActivePopupRepeatedAlternativesMain}
                        />
                    }

                    {/* PopupAlertMessage */}
                    {answerMainQuestionAlert &&
                        <PopupAlertMessage 
                            text="Oops!!! Please answer the question before moving on to the next one!"
                            activePopup={setAnswerMainQuestionAlert}
                            specificStyles={styles.popupAlertMessage}
                        />
                    }

                    {noDataAlert &&
                        <PopupAlertMessage 
                            text="No data found. Need to mock the API."
                            activePopup={setNoDataAlert}
                            specificStyles={styles.popupAlertMessage}
                        />
                    }

                    {activePopupZeroTimerMainAlert && 
                        <PopupAlertMessage 
                            text='Oops! Time is up! Please pay attention to the exam time limit.' 
                            specificStyles={styles.popupAlertMessage}
                            activePopup={setActivePopupZeroTimerMainAlert}
                        />
                    }

                    {repeatedIdsList &&
                        <PopupAlertMessage 
                            text={`Duplicate IDs found (IDs: ${uniqueIds()}) in your database. Please fix them.`}
                            activePopup={setRepeatedIdsList}
                            specificStyles={styles.popupAlertMessage}
                        />
                    }

                    {repeatedNumbersList &&
                        <PopupAlertMessage 
                            text={`Duplicate numbers found (Numbers: ${uniqueNumbers()}) in your database. Please fix them.`}
                            activePopup={setRepeatedNumbersList}
                            specificStyles={styles.popupAlertMessage}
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

export default Main;
