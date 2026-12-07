import styles from './Header.module.css'
import image from '../../imgs/icon-start.png'
import NavigationItem from './NavigationItem'
import soundClick from '../../audios/clickAudio.mp3'
import none from '../../imgs/profiles/none.png'
import profileVictor from '../../imgs/profiles/profile-victor.png'
import ButtonDefault from '../ButtonDefault'
import ModalInfoUser from '../Modal/ModalInfoUser'
import { Link, useOutletContext } from 'react-router-dom'
import { RxHamburgerMenu } from "react-icons/rx"
import { useContext, useState } from 'react'
import { DataContext } from '../DataContext'
import { FiLogOut } from "react-icons/fi";

function Header() {

    const audioClick = new Audio(soundClick) // armazena o som 'soundClick'

    const { getApi, setGetApi, listUnicQuestionsContext, listMultiQuestionsContext, listThreeMultiQuestionsContext } = useContext(DataContext)

    const { setLoginValidate, setNameUser, truncatedText, mute, activePageFormsQuestionsOptions, setActivePauseTimer, setNumCorrectOption, 
        setNumIncorrectOption, currentUser, listAnswerCorrectIncorrect, setListAnswerCorrectIncorrect } = useOutletContext()

    const [activeLinksHamburguer, setActiveLinkesHamburguer] = useState(false)

    const [listAllQuestions] = useState([...listUnicQuestionsContext, ...listMultiQuestionsContext, ...listThreeMultiQuestionsContext])

    // habilitar ou não os links de navegação ao clicar quando o menu hamburguer está ativado na resolução até 580px
    function ableLinks() {
        setActiveLinkesHamburguer(!activeLinksHamburguer)

    }

    const sound = () => { // ativa o som 'audioClick'
        mute === false && audioClick.play()
    }

    const [imagesDescriptions] = useState({
        none: none,
        profileVictor: profileVictor

    })

    function signOut() {
        setLoginValidate(false)
        setNameUser('')

        // zerar variáveis do dataResults da página Base ao fazer logout
        setNumCorrectOption(0)
        setNumIncorrectOption(0)

    }

    function clickIcon() {
        setGetApi(!getApi)
        setActivePauseTimer(false) // desativa o pause do Timer ao mudar de página, retorna ao valor inicial
        sound()

    }

    return(
        <div className={styles.header}>
            <Link 
                to='/'
                className={styles.linkHeader} 
            >
                <img
                    onClick={clickIcon}
                    className={styles.iconStart} 
                    src={image}
                    alt='icon-start' 
                />
            </Link>

            {/* barra de navegação */}
            <nav className={styles.navigationBar}>
                {!activePageFormsQuestionsOptions && 
                    <RxHamburgerMenu
                        onClick={ableLinks} 
                        className={styles.hamburger} 
                    />
                }

                <ul className={activeLinksHamburguer ? 
                    styles.navBarHamburguer
                    : 
                    styles.navBar}
                >
                    {!activePageFormsQuestionsOptions &&
                    <>
                        {/* página info */}
                        <Link
                            to='/page-info'
                            className={activeLinksHamburguer ? styles.linksNavigationHamburguer: styles.linksNavigation}
                        >
                            <NavigationItem 
                                onClick={sound}
                                itemName='info'
                            />
                        </Link>

                        {/* página quiz builder */}
                        <Link
                            to='/page-quiz-builder'
                            className={activeLinksHamburguer ? styles.linksNavigationHamburguer: styles.linksNavigation}
                        >
                            <NavigationItem 
                                onClick={sound}
                                itemName='quiz builder'
                            />
                        </Link>

                    </>
                    }
                                   
                </ul>

            </nav>

            {/* perfil do usuário logado */}

            <div
                key={currentUser.name}
                className={styles.containerLoginSignin}
            >
                <div className={styles.containerLoginSigninImageName}>
                    {currentUser.imageProfile && 
                    <img
                        src={imagesDescriptions[currentUser.imageProfile]}
                        className={styles.containerLoginSigninImageNameImg}
                        alt='img perfil'
                    />}

                    <p className={styles.containerLoginSigninImageNameLongText}>{truncatedText(currentUser.name, 6)}</p>

                    <ModalInfoUser 
                        currentUser={currentUser} 
                        listAnswerCorrectIncorrect={listAnswerCorrectIncorrect} 
                        setListAnswerCorrectIncorrect={setListAnswerCorrectIncorrect}
                        listAllQuestions={listAllQuestions}
                    />

                </div>

                <Link className={styles.linkContainerButtonSignout} to='/'>
                    <div className={styles.containerButtonSignout}>
                        <ButtonDefault
                            onClick={signOut}
                            buttonName='SIGN OUT'
                            specificStyleButton={styles.specificStylesSignoutButton}
                        />

                    </div>

                    <FiLogOut 
                        onClick={signOut}
                        className={styles.iconSignout}
                    />
                    
                </Link>

            </div>
            
        </div>
    )

}

export default Header;
