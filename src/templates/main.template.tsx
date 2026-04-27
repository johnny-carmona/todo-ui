import { Footer } from '../shared/components/footer'
import { Header } from '../shared/components/header'
function MainTemplate() {
  return (
    <>
      <Header />
      <div className='main'>
        main content here
      </div>
      <Footer />
    </>
  )
}