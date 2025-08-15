import {Component} from 'react'

import Loader from 'react-loader-spinner'

import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'

import './index.css'

const apistausConstant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  progress: 'IN_PROGRESS',
  failure: 'FAILURE',
}
const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]

// Write your code here
class GithubPopularRepos extends Component {
  state = {
    repositoryData: [],
    apistatus: apistausConstant.initial,
    activateLanguagestatus: languageFiltersData[0].id,
  }

  componentDidMount() {
    this.getRepositry()
  }

  getRepositry = async () => {
    const {activateLanguagestatus} = this.state

    this.setState({apistatus: apistausConstant.progress})
    const apiurl = `https://apis.ccbp.in/popular-repos?language=${activateLanguagestatus}`
    const options = {
      method: 'GET',
    }
    const response = await fetch(apiurl, options)
    if (response.ok === true) {
      const fetchData = await response.json()
      const updateData = fetchData.popular_repos.map(eachvalue => ({
        id: eachvalue.id,
        name: eachvalue.name,
        imgurl: eachvalue.avatar_url,
        forkscount: eachvalue.forks_count,
        starscount: eachvalue.stars_count,
        issuescount: eachvalue.issues_count,
      }))
      this.setState({
        repositoryData: updateData,
        apistatus: apistausConstant.success,
      })
    } else {
      this.setState({apistatus: apistausConstant.failure})
    }
  }

  renderLoging = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
    </div>
  )

  renderFailureView = () => (
    <div className="fail-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="fail-view"
      />
      <h1 className="fail-heading">Something went wrong</h1>
    </div>
  )

  renderSuccessview = () => {
    const {repositoryData} = this.state

    return (
      <ul className="repositry-container">
        {repositoryData.map(eachrepositry => (
          <RepositoryItem
            key={eachrepositry.id}
            repositryDetails={eachrepositry}
          />
        ))}
      </ul>
    )
  }

  renderRepositoryItem = () => {
    const {apistatus} = this.state

    switch (apistatus) {
      case apistausConstant.success:
        return this.renderSuccessview()
      case apistausConstant.failure:
        return this.renderFailureView()
      case apistausConstant.progress:
        return this.renderLoging()
      default:
        return null
    }
  }

  setActivelanguageStatus = newFilter => {
    this.setState({activateLanguagestatus: newFilter}, this.getRepositry)
  }

  renderlanguageFilterItem = () => {
    const {activateLanguagestatus} = this.state
    return (
      <ul className="filter-list">
        {languageFiltersData.map(eachfilter => (
          <LanguageFilterItem
            key={eachfilter.id}
            activeDetails={eachfilter}
            isActive={eachfilter.id === activateLanguagestatus}
            setActivelanguageStatus={this.setActivelanguageStatus}
          />
        ))}
      </ul>
    )
  }

  render() {
    return (
      <div className="bg-container">
        <div className="main-container">
          <h1 className="main-heading">Popular</h1>
          {this.renderlanguageFilterItem()}
          {this.renderRepositoryItem()}
        </div>
      </div>
    )
  }
}
export default GithubPopularRepos
