// Write your code here
import './index.css'

const RepositoryItem = props => {
  const {repositryDetails} = props
  const {name, imgurl, forkscount, starscount, issuescount} = repositryDetails
  return (
    <li className="repositry-list">
      <img className="image" src={imgurl} alt={name} />
      <h1 className="repositry-name">{name}</h1>
      <div className="result-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
          alt="stars"
          className="star-img"
        />
        <p className="star-count">{starscount} stars</p>
      </div>
      <div className="result-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
          alt="forks"
          className="star-img"
        />
        <p className="star-count">{forkscount} forks</p>
      </div>
      <div className="result-view">
        <img
          src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
          alt="open issues"
          className="star-img"
        />
        <p className="star-count">{issuescount} open issues</p>
      </div>
    </li>
  )
}

export default RepositoryItem
