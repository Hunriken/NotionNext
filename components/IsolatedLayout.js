import NotionPage from '@/components/NotionPage'
import { useGlobal } from '@/lib/global'
import CatalogWrapper from '@/themes/matery_custom/components/CatalogWrapper'

export default function IsolatedLayout({ post }) {
  const { fullWidth } = useGlobal()

  return (
    <div
      id='inner-wrapper'
      className={`w-full ${fullWidth ? 'xl:px-32' : 'lg:max-w-3xl 2xl:max-w-4xl'}`}>
      <div className='-mt-16 transition-all duration-300 rounded-md mx-3 lg:border lg:rounded-xl lg:py-4 bg-white dark:bg-black/10 backdrop-blur-md dark:border-white/10'>
        <div className='overflow-x-auto md:w-full px-3'>
          <div className='lg:px-10 subpixel-antialiased'>
            <article id='article-wrapper' itemScope>
              <section
                className={`justify-center mx-auto ${fullWidth ? '' : 'max-w-2xl lg:max-w-full'}`}>
                <NotionPage post={post} />
              </section>
            </article>
          </div>
        </div>
      </div>

      <CatalogWrapper post={post} fullWidth={fullWidth} />
    </div>
  )
}
