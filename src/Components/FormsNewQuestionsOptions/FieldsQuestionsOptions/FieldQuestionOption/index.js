import styles from './FieldQuestionOption.module.css'
import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'

function FieldQuestionOption({ 
    nameText, readyToCleanAll, readyToSendForm1, setReadyToSendForm1, readyToSendForm2, setReadyToSendForm2,
    readyToSendForm3, setReadyToSendForm3, readyToSendForm4, setReadyToSendForm4, readyToSendForm5, setReadyToSendForm5, 
    readyToSendForm6, setReadyToSendForm6, setValueForm1, setValueForm2, setValueForm3, setValueForm4, setValueForm5, setValueForm6,
    placeholder
}) {

    const uniqueId = uuidv4() // id única para somente para os campos    
    const [newValue, setNewValue] = useState("") // valor capturado do textarea    
    const [formsTitlesTarget, setFormsTitlesTarget] = useState("") // valores dos títulos dos 4 forms
    const [openSelect, setOpenSelect] = useState(false); // variável usada no select

    const { listImagesQuestions, listIconsDescriptions, listImagesDescriptions } = useOutletContext()

    function newValueFunc(e) {
        (nameText === "Image Question:") ? // se for select sobe mais um elemento pai para poder capturar
        // capturar o texto do título do form alvo ao mudar os valores dos campos
        setFormsTitlesTarget(e?.target.parentElement.parentElement.parentElement.parentElement.children[0].textContent)
        :
        (nameText === "Icon Description:" || nameText === "Image Description:") ? // tem que subir mais um nível para capturar o título
        setFormsTitlesTarget(e?.target.parentElement.parentElement.parentElement.parentElement.parentElement.children[0].textContent)
        :
        setFormsTitlesTarget(e?.target.parentElement.parentElement.parentElement.children[0].textContent)

        setNewValue(e?.target.value)

    }

    //atualizando os valores e certificando que todos estão capturados antes de salvar os dados dos forms
    useEffect(() => { 
        if (formsTitlesTarget  === "MainQuestions") { // forms 1
            nameText === "Question: *" && setValueForm1(newValue) // setNewQuestionTextMain

            nameText === "Image Question:" && setValueForm1(newValue) // setNewImageQuestionMain
            
            nameText === "Answer: *" && setValueForm1(newValue) // setNewCorrectAnswerMain

            nameText === "Description: *" && setValueForm1(newValue) // setNewDescriptionMain
            
            nameText === "Icon Description:" && setValueForm1(newValue) // setNewIconDescriptionMain

            nameText === "Image Description:" && setValueForm1(newValue) // setNewImageDescriptionMain
            
        }  else if (formsTitlesTarget === "MainOptions") { // form 2
            nameText === "A:" && setValueForm2(newValue) // setNewOptionAMain

            nameText === "B:" && setValueForm2(newValue) // setNewOptionBMain

            nameText === "C:" && setValueForm2(newValue) // setNewOptionCMain                

            nameText === "D:" && setValueForm2(newValue) // setNewOptionDMain

            nameText === "E:" && setValueForm2(newValue) // setNewOptionEMain

            nameText === "Number: *" && setValueForm2(newValue) // setNewOptionNumberMain
        
        } else if (formsTitlesTarget === "MultiQuestions") { // form 3
            nameText === "Question: *" && setValueForm3(newValue) // setNewQuestionTextMulti

            nameText === "Image Question:" && setValueForm3(newValue) // setNewImageQuestionMulti

            nameText === "Answer1: *" && setValueForm3(newValue) // setNewCorrectAnswerMulti1

            nameText === "Answer2: *" && setValueForm3(newValue) // setNewCorrectAnswerMulti2

            nameText === "Description: *" && setValueForm3(newValue) // setNewDescriptionMulti
            
            nameText === "Icon Description:" && setValueForm3(newValue) // setNewIconDescriptionMulti

            nameText === "Image Description:" && setValueForm3(newValue) // setNewImageDescriptionMulti
    
        } else if (formsTitlesTarget === "MultiOptions") { // form 4
            nameText === "A:" && setValueForm4(newValue) // setNewOptionAMulti
    
            nameText === "B:" && setValueForm4(newValue) // setNewOptionBMulti
            
            nameText === "C:" && setValueForm4(newValue) // setNewOptionCMulti
            
            nameText === "D:" && setValueForm4(newValue) // setNewOptionDMulti
            
            nameText === "E:" && setValueForm4(newValue) // setNewOptionEMulti
            
            nameText === "Number: *" && setValueForm4(newValue) // setNewOptionNumberMulti

        } else if (formsTitlesTarget === "ThreeMultiQuestions") { // form 5
            nameText === "Question: *" && setValueForm5(newValue) // setNewQuestionTextThreeMulti

            nameText === "Image Question:" && setValueForm5(newValue) // setNewImageQuestionThreeMulti

            nameText === "Answer1: *" && setValueForm5(newValue) // setNewCorrectAnswerThreeMulti1

            nameText === "Answer2: *" && setValueForm5(newValue) // setNewCorrectAnswerThreeMulti2
            
            nameText === "Answer3: *" && setValueForm5(newValue) // setNewCorrectAnswerThreeMulti3

            nameText === "Description: *" && setValueForm5(newValue) // setNewDescriptionThreeMulti
            
            nameText === "Icon Description:" && setValueForm5(newValue) // setNewIconDescriptionThreeMulti

            nameText === "Image Description:" && setValueForm5(newValue) // setNewImageDescriptionThreeMulti
    
        } else if (formsTitlesTarget === "ThreeMultiOptions") { // form 6
            nameText === "A:" && setValueForm6(newValue) // setNewOptionAThreeMulti
    
            nameText === "B:" && setValueForm6(newValue) // setNewOptionBThreeMulti
            
            nameText === "C:" && setValueForm6(newValue) // setNewOptionCThreeMulti
            
            nameText === "D:" && setValueForm6(newValue) // setNewOptionDThreeMulti
            
            nameText === "E:" && setValueForm6(newValue) // setNewOptionEThreeMulti

            nameText === "F:" && setValueForm6(newValue) // setNewOptionFThreeMulti
            
            nameText === "Number: *" && setValueForm6(newValue) // setNewOptionNumberThreeMulti

        }

        if (readyToSendForm1 || readyToSendForm2 || readyToSendForm3 || readyToSendForm4 || readyToSendForm5 || readyToSendForm6) { // apaga os valores dos campos ao salvar
            setNewValue('')

            // retornando as variáveis 'readyToSendForm' ao estado inicial para não resetar os campos novamente
            setReadyToSendForm1 && setReadyToSendForm1(false)
            setReadyToSendForm2 && setReadyToSendForm2(false)
            setReadyToSendForm3 && setReadyToSendForm3(false)
            setReadyToSendForm4 && setReadyToSendForm4(false)
            setReadyToSendForm5 && setReadyToSendForm5(false)
            setReadyToSendForm6 && setReadyToSendForm6(false)
            
        }

    }, [formsTitlesTarget, nameText, readyToCleanAll, newValue, setValueForm1, setValueForm2, setValueForm3, setValueForm4, setValueForm5, setValueForm6, 
        readyToSendForm1, setReadyToSendForm1, readyToSendForm2, setReadyToSendForm2, readyToSendForm3, setReadyToSendForm3, readyToSendForm4, setReadyToSendForm4, 
        readyToSendForm5, setReadyToSendForm5, readyToSendForm6, setReadyToSendForm6])

    return(
        <div className={styles.field}>
            <div
                className={`labelTextarea ${(nameText === "Image Question:" || nameText === "Icon Description:" || nameText === "Image Description:") ? 
                    styles.containerFieldSelect 
                    :
                    (nameText === "A:" || nameText === "B:" || nameText === "C:" || nameText === "D:" || nameText === "E:" || nameText === "F:") ?
                    styles.containerFieldOption
                    : 
                    styles.containerField}`}
            >
                <label
                    className={styles.labelCreateForm}
                    htmlFor={uniqueId}
                >
                    {nameText}
                </label>
                
                {(nameText === "Number: *") ? // aparecer o campo do tipo input se for números
                    <input 
                        value={newValue}
                        onChange={(e) => newValueFunc(e)}
                        type='number'
                        id={uniqueId}
                        className={styles.inputCreateForm}
                        placeholder={placeholder}
                    />
                    :
                    (nameText === "Image Question:" || nameText === "Icon Description:" || nameText === "Image Description:") ? // aparece select se for campos de escolha
                    <div className={`${styles.selectWrap} ${openSelect ? styles.openSelect : ""}`}>
                        <select
                            value={newValue} 
                            onChange={(e) => {
                                newValueFunc(e)
                                setOpenSelect(false)                               
                            }}
                            onBlur={() => setOpenSelect(false)}
                            onMouseDown={() => setOpenSelect(open => !open)}
                            className={`${newValue ? styles.selectCreateFormSelected : styles.selectCreateForm}`}
                        >                            
                            <option
                                value='' 
                                disabled
                                className={styles.optionCreateFormFirst}
                            >
                                Select an option
                            </option>

                            {nameText === "Image Question:" && 
                                listImagesQuestions.map(image => <option key={image} value={image} className={styles.optionCreateForm}>{image}</option>)
                            }
                            {nameText === "Icon Description:" && 
                                listIconsDescriptions.map(icon => <option key={icon} value={icon} className={styles.optionCreateForm}>{icon}</option>)
                            }
                            {nameText === "Image Description:" && 
                                listImagesDescriptions.map(image => <option key={image} value={image} className={styles.optionCreateForm}>{image}</option>)
                            }
                        </select>

                    </div>
                    :
                    // aparecer o campo do tipo textarea se for string
                    <textarea 
                        value={newValue}
                        onChange={(e) => newValueFunc(e)}
                        id={uniqueId}
                        className={styles.textAreaCreateForm}
                        placeholder={placeholder}
                    />

                }

            </div>

        </div>

    )
}

export default FieldQuestionOption;
