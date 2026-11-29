import styles from './FieldsQuestionsOptions.module.css'
import FieldQuestionOption from './FieldQuestionOption'

function FieldsQuestionsOptions({ 
    type, nameText1, nameText2, nameText3, nameText4, nameText5, nameText6, nameText7, nameText8, 
    readyToSendForm1, setReadyToSendForm1, readyToSendForm2, setReadyToSendForm2, readyToSendForm3, setReadyToSendForm3, 
    readyToSendForm4, setReadyToSendForm4, readyToSendForm5, setReadyToSendForm5, readyToSendForm6, setReadyToSendForm6,
    /* campos form1 */ setNewQuestionTextMain, setNewImageQuestionMain, setNewCorrectAnswerMain, 
    setNewIconDescriptionMain, setNewDescriptionMain, setNewImageDescriptionMain, 
    /* campos form2 */ setNewOptionAMain, setNewOptionBMain, setNewOptionCMain,  
    setNewOptionDMain, setNewOptionEMain, setNewOptionNumberMain, 
    /* campos form3 */ setNewQuestionTextMulti, setNewImageQuestionMulti, setNewCorrectAnswerMulti1, setNewCorrectAnswerMulti2, 
    setNewIconDescriptionMulti, setNewDescriptionMulti, setNewImageDescriptionMulti,
    /* campos form4 */ setNewOptionAMulti, setNewOptionBMulti, setNewOptionCMulti,  
    setNewOptionDMulti, setNewOptionEMulti, setNewOptionNumberMulti,
    /* campos form5 */ setNewQuestionTextThreeMulti, setNewImageQuestionThreeMulti,
    setNewCorrectAnswerThreeMulti1, setNewCorrectAnswerThreeMulti2, setNewCorrectAnswerThreeMulti3,
    setNewIconDescriptionThreeMulti, setNewDescriptionThreeMulti, setNewImageDescriptionThreeMulti,
    /* campos form6 */ setNewOptionAThreeMulti, setNewOptionBThreeMulti, setNewOptionCThreeMulti,  
    setNewOptionDThreeMulti, setNewOptionEThreeMulti, setNewOptionFThreeMulti, setNewOptionNumberThreeMulti
}) {

    return(
        <>
            {nameText1 === 'Question: *' && 
            <div className={styles.containerTitles}>
                <span>Question</span>
                
            </div>}

            {nameText1 === 'A:' && 
            <div className={styles.containerTitles}>
                <span>Options</span>
                
            </div>}

            <FieldQuestionOption
                nameText={nameText1}
                placeholder={nameText1 === 'Question: *' || nameText1 === 'Question: *' ? 'Type the question...' : nameText1 === 'A:' ? 'Type option text...' : null}
             
                setValueForm1={setNewQuestionTextMain} // campo 1 do form 1   
                setValueForm2={setNewOptionAMain} //campo 1 do form 2               
                setValueForm3={setNewQuestionTextMulti} //campo 1 do form 3              
                setValueForm4={setNewOptionAMulti} //campo 1 do form 4            
                setValueForm5={setNewQuestionTextThreeMulti} //campo 1 do form 5           
                setValueForm6={setNewOptionAThreeMulti} //campo 1 do form 6

                readyToSendForm1={readyToSendForm1}
                setReadyToSendForm1={setReadyToSendForm1}
                readyToSendForm2={readyToSendForm2}
                setReadyToSendForm2={setReadyToSendForm2}
                readyToSendForm3={readyToSendForm3}
                setReadyToSendForm3={setReadyToSendForm3}
                readyToSendForm4={readyToSendForm4}
                setReadyToSendForm4={setReadyToSendForm4}
                readyToSendForm5={readyToSendForm5}
                setReadyToSendForm5={setReadyToSendForm5}
                readyToSendForm6={readyToSendForm6}
                setReadyToSendForm6={setReadyToSendForm6}
            />

            <FieldQuestionOption
                nameText={nameText2}
                placeholder={nameText2 === 'B:' ? 'Type option text...' : null}
     
                setValueForm1={setNewImageQuestionMain} // campo 2 do form 1             
                setValueForm2={setNewOptionBMain} // campo 2 do form 2               
                setValueForm3={setNewImageQuestionMulti} // campo 2 do form 3             
                setValueForm4={setNewOptionBMulti} // campo 2 do form 4           
                setValueForm5={setNewImageQuestionThreeMulti} // campo 2 do form 5           
                setValueForm6={setNewOptionBThreeMulti} // campo 2 do form 6

                readyToSendForm1={readyToSendForm1}
                setReadyToSendForm1={setReadyToSendForm1}
                readyToSendForm2={readyToSendForm2}
                setReadyToSendForm2={setReadyToSendForm2}
                readyToSendForm3={readyToSendForm3}
                setReadyToSendForm3={setReadyToSendForm3}
                readyToSendForm4={readyToSendForm4}
                setReadyToSendForm4={setReadyToSendForm4}
                readyToSendForm5={readyToSendForm5}
                setReadyToSendForm5={setReadyToSendForm5}
                readyToSendForm6={readyToSendForm6}
                setReadyToSendForm6={setReadyToSendForm6}
            />

            {nameText1 === 'Question: *' && 
            <div className={styles.containerTitles}>
                <span>Answer & Description</span>
                
            </div>}

            <FieldQuestionOption
                nameText={nameText3}
                placeholder={nameText3 === 'Answer: *' ? 'Type the correct answer...' : nameText3 === 'Answer1: *' ? 'Type the correct answer 1...' : nameText3 === 'C:' ? 'Type option text...' : null}

                setValueForm1={setNewCorrectAnswerMain} // campo 3 do form 1
                setValueForm2={setNewOptionCMain} // campo 3 do form 2
                setValueForm3={setNewCorrectAnswerMulti1} // campo 3 do form 3
                setValueForm4={setNewOptionCMulti} // campo 3 do form 4
                setValueForm5={setNewCorrectAnswerThreeMulti1} // campo 3 do form 5
                setValueForm6={setNewOptionCThreeMulti} // campo 3 do form 6
                
                readyToSendForm1={readyToSendForm1}
                setReadyToSendForm1={setReadyToSendForm1}
                readyToSendForm2={readyToSendForm2}
                setReadyToSendForm2={setReadyToSendForm2}
                readyToSendForm3={readyToSendForm3}
                setReadyToSendForm3={setReadyToSendForm3}
                readyToSendForm4={readyToSendForm4}
                setReadyToSendForm4={setReadyToSendForm4}
                readyToSendForm5={readyToSendForm5}
                setReadyToSendForm5={setReadyToSendForm5}
                readyToSendForm6={readyToSendForm6}
                setReadyToSendForm6={setReadyToSendForm6}
            />

            <FieldQuestionOption
                nameText={nameText4}
                placeholder={nameText4 === 'Description: *' ? 'Explain the answer...' : nameText4 === 'Answer2: *' ? 'Type the correct answer 2...' : nameText4 === 'D:' ? 'Type option text...' : null}
             
                setValueForm1={setNewDescriptionMain} // campo 4 do form 1   
                setValueForm2={setNewOptionDMain} // campo 4 do form 2
                setValueForm3={setNewCorrectAnswerMulti2} // campo 4 do form 3
                setValueForm4={setNewOptionDMulti} // campo 4 do form 4
                setValueForm5={setNewCorrectAnswerThreeMulti2} // campo 4 do form 5
                setValueForm6={setNewOptionDThreeMulti} // campo 4 do form 6 
                
                readyToSendForm1={readyToSendForm1}
                setReadyToSendForm1={setReadyToSendForm1}
                readyToSendForm2={readyToSendForm2}
                setReadyToSendForm2={setReadyToSendForm2}
                readyToSendForm3={readyToSendForm3}
                setReadyToSendForm3={setReadyToSendForm3}
                readyToSendForm4={readyToSendForm4}
                setReadyToSendForm4={setReadyToSendForm4}
                readyToSendForm5={readyToSendForm5}
                setReadyToSendForm5={setReadyToSendForm5}
                readyToSendForm6={readyToSendForm6}
                setReadyToSendForm6={setReadyToSendForm6}                    
            />

            {/* campo utilizado somente no 'multiQuestion' */}
            {(type === 'multiQuestion') &&
            <>
                <FieldQuestionOption
                    nameText={nameText5}
                    placeholder={nameText5 === 'Description: *' ? 'Explain the answer...' : nameText5 === 'Answer3: *' ? 'Type the correct answer 3...' : (type === 'mainOption' || type === 'multiOption') && nameText5 === 'E:' ? 'Optional...' : nameText5 === 'E:' ? 'Type option text...' : null}

                    setValueForm3={setNewDescriptionMulti} // campo 5 do form 3

                    readyToSendForm3={readyToSendForm3}
                    setReadyToSendForm3={setReadyToSendForm3}              
                />
            
            </>} 
            
            {/* campos utilizados somentes nos 'mainOption', 'multiOption', 'threeMultiQuestion' e 'threeMultiOption' */}
            {(type === 'mainOption' || type === 'multiOption' || type === 'threeMultiQuestion' || type === 'threeMultiOption') && 
            <>
                <FieldQuestionOption
                    nameText={nameText5}
                    placeholder={nameText5 === 'Description: *' ? 'Explain the answer...' : nameText5 === 'Answer3: *' ? 'Type the correct answer 3...' : (type === 'mainOption' || type === 'multiOption') && nameText5 === 'E:' ? 'Optional...' : nameText5 === 'E:' ? 'Type option text...' : null}

                    setValueForm2={setNewOptionEMain} // campo 5 do form 2
                    setValueForm4={setNewOptionEMulti} // campo 5 do form 4
                    setValueForm5={setNewCorrectAnswerThreeMulti3} // campo 5 do form 5
                    setValueForm6={setNewOptionEThreeMulti} // campo 5 do form 6

                    readyToSendForm2={readyToSendForm2}
                    setReadyToSendForm2={setReadyToSendForm2}
                    readyToSendForm4={readyToSendForm4}
                    setReadyToSendForm4={setReadyToSendForm4}
                    readyToSendForm5={readyToSendForm5}
                    setReadyToSendForm5={setReadyToSendForm5}
                    readyToSendForm6={readyToSendForm6}
                    setReadyToSendForm6={setReadyToSendForm6}                
                />

                {nameText6 === 'Number: *' && 
                <div className={styles.containerTitles}>
                    <span>Details</span>
                    
                </div>}

                <FieldQuestionOption
                    nameText={nameText6}
                    placeholder={nameText6 === 'Number: *' ? 'e.g. 10' : nameText6 === 'Description: *' ? 'Explain the answer...' : nameText6 === 'F:' ? 'Type option text...' : null}
            
                    setValueForm2={setNewOptionNumberMain} // campo 6 do form 2
                    setValueForm4={setNewOptionNumberMulti} // campo 6 do form 4
                    setValueForm5={setNewDescriptionThreeMulti} // campo 6 do form 5
                    setValueForm6={setNewOptionFThreeMulti} // campo 6 do form 6

                    readyToSendForm2={readyToSendForm2}
                    setReadyToSendForm2={setReadyToSendForm2}
                    readyToSendForm4={readyToSendForm4}
                    setReadyToSendForm4={setReadyToSendForm4}
                    readyToSendForm5={readyToSendForm5}
                    setReadyToSendForm5={setReadyToSendForm5}
                    readyToSendForm6={readyToSendForm6}
                    setReadyToSendForm6={setReadyToSendForm6}
                />
            
            </>}

            {/* campos utilizados somente no 'mainQuestion' */}
            {type === 'mainQuestion' && 
            <div className={styles.continarfields5and6}>
                <FieldQuestionOption
                    nameText={nameText5}
                    placeholder={nameText5 === 'Description: *' ? 'Explain the answer...' : nameText5 === 'Answer3: *' ? 'Type the correct answer 3...' : (type === 'mainOption' || type === 'multiOption') && nameText5 === 'E:' ? 'Optional...' : nameText5 === 'E:' ? 'Type option text...' : null}
         
                    setValueForm1={setNewIconDescriptionMain} // campo 5 do form 1

                    readyToSendForm1={readyToSendForm1}
                    setReadyToSendForm1={setReadyToSendForm1}             
                />

                <FieldQuestionOption
                    nameText={nameText6}
                    placeholder={nameText6 === 'Number: *' ? 'e.g. 10' : nameText6 === 'Description: *' ? 'Explain the answer...' : nameText6 === 'F:' ? 'Type option text...' : null}
      
                    setValueForm1={setNewImageDescriptionMain} // campo 6 do form 1

                    readyToSendForm1={readyToSendForm1}
                    setReadyToSendForm1={setReadyToSendForm1}
                />

            </div>}
            
            {/* campos utilizados somente no 'multiQuestion' */}
            {type === 'multiQuestion' &&
            <div className={styles.continarfields6and7}>
                <FieldQuestionOption
                    nameText={nameText6}
                    placeholder={nameText6 === 'Number: *' ? 'e.g. 10' : nameText6 === 'Description: *' ? 'Explain the answer...' : nameText6 === 'F:' ? 'Type option text...' : null}

                    setValueForm3={setNewIconDescriptionMulti} // campo 6 do form 3

                    readyToSendForm3={readyToSendForm3}
                    setReadyToSendForm3={setReadyToSendForm3}
                />

                {nameText7 && <FieldQuestionOption
                    nameText={nameText7}
                    placeholder={nameText7 === 'Number: *' ? 'e.g. 10' : null}
                      
                    setValueForm3={setNewImageDescriptionMulti} // campo 7 do form 3
                    
                    readyToSendForm3={readyToSendForm3}
                    setReadyToSendForm3={setReadyToSendForm3}
                />}

            </div>}

            {/* campos utilizados somente no 'threeMultiQuestion' */}
            {type === 'threeMultiQuestion' &&
            <div className={styles.continarfields7and8}>
                {nameText7 && <FieldQuestionOption
                    nameText={nameText7}
                    placeholder={nameText7 === 'Number: *' ? 'e.g. 10' : null}

                    setValueForm5={setNewIconDescriptionThreeMulti} // campo 7 do form 5
                    
                    readyToSendForm5={readyToSendForm5}
                    setReadyToSendForm5={setReadyToSendForm5}
                />}

                {nameText8 && <FieldQuestionOption
                    nameText={nameText8}
                      
                    setValueForm5={setNewImageDescriptionThreeMulti} // campo 8 do form 5
                
                    readyToSendForm5={readyToSendForm5}
                    setReadyToSendForm5={setReadyToSendForm5}
                />}

            </div>}

            {nameText7 === 'Number: *' && 
            <div className={styles.containerTitles}>
                <span>Details</span>
                
            </div>}

            {/* campo utilizado somente no 'threeMultiOption' */}
            {nameText7 && type === 'threeMultiOption' && 
            <FieldQuestionOption
                nameText={nameText7}
                placeholder={nameText7 === 'Number: *' ? 'e.g. 10' : null}
    
                setValueForm6={setNewOptionNumberThreeMulti} // campo 7 do form 6
                
                readyToSendForm6={readyToSendForm6}
                setReadyToSendForm6={setReadyToSendForm6}
            />}
                   
        </>
    )

}

export default FieldsQuestionsOptions;
