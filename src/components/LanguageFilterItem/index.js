// Write your code here
import './index.css'

const LanguageFilterItem = props => {
  const {activeDetails, isActive, setActivelanguageStatus} = props
  const {id, language} = activeDetails

  const ActiveorNot = isActive ? 'language-Active active-btn' : 'active-btn'

  const onclicklanguage = () => {
    setActivelanguageStatus(id)
  }
  return (
    <li>
      <button className={ActiveorNot} type="button" onClick={onclicklanguage}>
        {language}
      </button>
    </li>
  )
}

export default LanguageFilterItem
