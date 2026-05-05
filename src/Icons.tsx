import './Icons.css'
import ASANA from '../public/asana-cuomo.svg'
import JIRA from '../public/jira-cuomo.svg'
import CONFLUENCE from '../public/confluence-cuomo.svg'
import WORDPRESS from '../public/wordpress-cuomo.svg'
import MONDAY from '../public/monday-cuomo.svg'
import STATAMIC from '../public/statamic-cuomo.svg'



function Icons() {

  return (
    <div className='icons-tech'>
      <img src={ASANA} />

      <img src={JIRA} />

      <img src={CONFLUENCE} />

      <img src={WORDPRESS} />

      <img src={MONDAY} />

      <img src={STATAMIC} />

    </div>
  )
}

export default Icons