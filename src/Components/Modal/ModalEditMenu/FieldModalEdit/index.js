import styles from './FieldModalEdit.module.css'
import { useOutletContext } from 'react-router-dom';
import { useState } from 'react';

function FieldModalEdit({ name, newValue, onChangeModal, required, errorMessageText, errorTargetLabel, voidField, questionMain, questionMulti }) {

  const [openSelect, setOpenSelect] = useState(false) // variável usada no select

  const { listImagesQuestions, listIconsDescriptions, listImagesDescriptions } = useOutletContext()

  function imageUndefined() {
    let filter = null

    if (name === "Image Question:" && (questionMain?.imageQuestion === 'none' || questionMulti?.imageQuestion === 'none')) {
      filter = null

    } else if (name === "Image Question:" && (listImagesQuestions.filter(image => image === questionMain?.imageQuestion)[0] || 
    listImagesQuestions.filter(image => image === questionMulti?.imageQuestion)[0])) {
      filter = null

    } else if (name === "Image Question:" && (!listImagesQuestions.filter(image => image === questionMain?.imageQuestion)[0] || 
    !listImagesQuestions.filter(image => image === questionMulti?.imageQuestion)[0])) {
      filter = questionMain?.imageQuestion || questionMulti?.imageQuestion

    } else if (name === "Icon Description:" && (questionMain?.iconDescription === 'none' || questionMulti?.iconDescription === 'none')) {
      filter = null

    } else if (name === "Icon Description:" && (listIconsDescriptions.filter(icon => icon === questionMain?.iconDescription)[0] || 
    listIconsDescriptions.filter(icon => icon === questionMulti?.iconDescription)[0])) {
      filter = null

    } else if (name === "Icon Description:" && (!listIconsDescriptions.filter(icon => icon === questionMain?.iconDescription)[0] || 
    !listIconsDescriptions.filter(icon => icon === questionMulti?.iconDescription)[0])) {
      filter = questionMain?.iconDescription || questionMulti?.iconDescription

    } else if (name === "Image Description:" && (questionMain?.imageDescription === 'none' || questionMulti?.imageDescription === 'none')) {
      filter = null

    } else if (name === "Image Description:" && (listImagesDescriptions.filter(image => image === questionMain?.imageDescription)[0] || 
    listImagesDescriptions.filter(image => image === questionMulti?.imageDescription)[0])) {
      filter = null

    } else if (name === "Image Description:" && (!listImagesDescriptions.filter(image => image === questionMain?.imageDescription)[0] || 
    !listImagesDescriptions.filter(image => image === questionMulti?.imageDescription)[0])) {
      filter = questionMain?.imageDescription || questionMulti?.imageDescription

    }

    return filter

  }

  return (
    // se for campo select
    <div className={styles.containerfieldModalEdit}> 
      {(name === "Image Question:" || name === "Icon Description:" || name === "Image Description:") ? // aparece select se for campos de escolha
      <div className={styles.fieldSelectModalEdit}>
        <label className={voidField?.includes(errorTargetLabel) ? 
          styles.nameErrorLabelText 
          : 
          styles.nameLabelTextSelect}
        >
          {name}
        </label>

        <div className={`${styles.selectWrap} ${openSelect ? styles.openSelect : ""}`}>
          <select
            value={newValue} 
            onChange={(e) => {onChangeModal(e); setOpenSelect(false)}}
            onBlur={() => setOpenSelect(false)}
            onMouseDown={() => setOpenSelect(open => !open)}
            className={((newValue && listImagesQuestions.filter(image => image === newValue)[0]) || 
              (newValue && listIconsDescriptions.filter(image => image === newValue)[0]) ||
              (newValue && listImagesDescriptions.filter(image => image === newValue)[0])) ? styles.selectEditSelected : styles.selectEdit}
          >                            
            <option
              value={'' || imageUndefined()} // valor vazio '' ou o próprio valor desconhecido que não existe na lista
              disabled
              className={styles.optionEditFirst}
            >
              Select an option
            </option>

            {name === "Image Question:" &&
              listImagesQuestions.map(image => 
                <option 
                  key={image} 
                  value={image} 
                  className={styles.optionEdit}>
                    {image}
                </option>)
            }

            {name === "Icon Description:" && 
              listIconsDescriptions.map(icon => 
                <option 
                  key={icon} 
                  value={icon} 
                  className={styles.optionEdit}>
                    {icon}
                </option>)
            }

            {name === "Image Description:" && 
              listImagesDescriptions.map(image => 
                <option 
                  key={image} 
                  value={image} 
                  className={styles.optionEdit}>
                    {image}
                </option>)
            }

          </select>

        </div>

      </div>
      :
      // se for campo input
      <div className={styles.fieldModalEdit}>
        {name && <label className={voidField?.includes(errorTargetLabel) ? 
          styles.nameErrorLabelText 
          : 
          styles.nameLabelText}
        >
          {name}
        </label>}
        
        <input
          className={voidField?.includes(errorTargetLabel) ?
            styles.inputErrorFieldModalEdit
            :
            styles.inputFieldModalEdit} 
          value={newValue} 
          onChange={onChangeModal}
          required={required}
        />

      </div>}
        
      {/* mensagem de alerta quando um campo obrigatório estiver vazio */}
      {voidField?.includes(errorTargetLabel) &&
        <span className={styles.errorMessageText}>{errorMessageText}</span>
      }
      
    </div>
  )
}

export default FieldModalEdit;
