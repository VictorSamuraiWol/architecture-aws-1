import styles from './ModalInfoUser.module.css'
import Modal from 'react-modal'
import { useContext, useEffect, useState } from 'react'
import { TiDeleteOutline } from "react-icons/ti"
import { BsFillInfoCircleFill } from "react-icons/bs";
import { BsDot } from "react-icons/bs";
import { GoDotFill } from "react-icons/go";
import { DataContext } from '../../DataContext';

Modal.setAppElement('#root')

function ModalInfoUser({ currentUser, listAnswerCorrectIncorrect, setListAnswerCorrectIncorrect, listAllQuestions }) {

  const { getApiUser, setGetApiUser } = useContext(DataContext)
  
  const [modalIsOpen, setModalIsOpen] = useState(false)

  function openModal() {
    setModalIsOpen(true)
    setGetApiUser(!getApiUser)

  }

  function closeModal() {
    setModalIsOpen(false)

  }

  useEffect(() => {
    // atualizar a lista de todas as questões respondidas
    currentUser.allAnsweredQuestions && setListAnswerCorrectIncorrect([...currentUser.allAnsweredQuestions])

  }, [currentUser.allAnsweredQuestions, setListAnswerCorrectIncorrect])

  return (
    <div className={styles.container}>
      <BsFillInfoCircleFill 
        onClick={openModal}
        className={styles.iconInfo} 
      />

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        contentLabel="ModalLogin"
        overlayClassName={styles.modalInfoUserOverlay}
        className={styles.modalInfoUserContent}
      > 
        <div className={styles.containerInfoUserModalDelete}>
          <h1 className={styles.infoUserModalText}>INFO</h1>

          <TiDeleteOutline
            onClick={closeModal}
            className={styles.infoUserModalDeleteIcon}
          />

        </div>

        <div className={styles.containerInfo}>
          <div className={styles.containerInfoNumberTexts}>
            <span className={styles.infoNumber}>{listAnswerCorrectIncorrect.length}</span>

            <div className={styles.containerTextsCorrectIncorrect}>
              <span className={styles.textSubtitleAnsweredQuestions}>Answered questions</span>

              
              <div className={styles.containerCorrectIncorrect}>
                <span className={styles.correct}>{listAnswerCorrectIncorrect.filter(q => q.correct === true).length} correct</span> 
                <BsDot /> 
                <span className={styles.incorrect}>{listAnswerCorrectIncorrect.filter(q => q.correct === false).length} incorrect</span>
              </div>

            </div>

          </div>

          <span className={styles.textSubtitleQuestionNumbers}>Question Numbers</span>

          <div className={styles.containerNumbers}>
            {listAnswerCorrectIncorrect.sort((a, b) => Number(a.number) - Number(b.number)).map((q, index) =>
            <div key={index} className={q.correct ? styles.numbersCorrect : styles.numbersIncorrect}>
              {q.number}
            </div>)}

            {currentUser.name.toLowerCase() === 'Example'.toLowerCase() && <div className={styles.alertMessageNoDataFound}>This is a static user. You need to sign in with a user from the API.</div>}

          </div>

          <div className={styles.containerLegends}>
            <div className={styles.legends}>
              <GoDotFill className={styles.iconColorCorrect} />

              <span className={styles.textLegendCorrect}>Correct</span>

            </div>

            <div className={styles.legends}>
              <GoDotFill className={styles.iconColorIncorrect}  />

              <span className={styles.textLegendIncorrect}>Incorrect</span>

            </div>

          </div>

        </div>

      </Modal>

    </div>

  )

}

export default ModalInfoUser;
