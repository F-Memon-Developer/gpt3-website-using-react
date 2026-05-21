import React from 'react'
import "./features.css";
import Feature from '../../components/feature/Feature';


// from they fine john he give of rich he. They age and
const featuresData = [
  {
    title: 'Improving and distrusts instantly',
    text: 'At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by. As put impossible own apartments'
  },
  {
    title: 'Become the tended active',
    text: 'At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by. As put impossible own apartments'
  },
  {
    title: 'Message or am Nothing',
    text: 'At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by. As put impossible own apartments'
  },
  {
    title: 'Really boy Law country',
    text: 'At jointure ladyship an insisted so humanity he. Friendly bachelor entrance to on by. As put impossible own apartments'
  },
]

const Features = () => {
  return (
    <div className='gpt3__features section__padding' id='features'>
      <div className="gpt3__features-heading">
        <h1 className='gradient__text'>
          The Future is Now and You just Need To Realize It. Step into Future Today & Make it Happen.
        </h1>
        <p>Request Early Access to Get Started</p>

      </div>
      <div className="gpt3__features-container">
      {featuresData.map((item, index) => (
        <Feature title={item.title} text={item.text} key={item.title + index} />
      ))}
      </div>
    </div>
  )
}

export default Features