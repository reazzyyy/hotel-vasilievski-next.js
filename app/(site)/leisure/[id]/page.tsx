import { Breadcrumbs, BREADCRUMBS_ITEMS } from '@shared/ui/Breadcrumbs';
import { additionalServices } from '@shared/ui/table';
import { Table } from '@shared/ui';
import { GallerySection } from '@/widgets/GallerySection'; 
import {GALLERY_ITEMS} from '@/widgets/GallerySection';


// const breadcrumbs = [...BREADCRUMBS_ITEMS, {
//   label: 'Спортивные площадки',
//   href: '/leisure-detail',
// }];


export default async function LeisureDetailPage({params} : {params: Promise<{id: string}>}) {
  const {id} = await params;
  // const leisure = await getLeisureById(id);
  // breadcrumbs.push({
  //   // label: leisure?.title || '',
  //   href: `/leisure-detail/${id}`,
  // });

  return (

    <section>
      <div className='container'>
        <Table {...additionalServices} />
        <GallerySection images={GALLERY_ITEMS} ></GallerySection>
      </div>
      

    </section>

  );
}
