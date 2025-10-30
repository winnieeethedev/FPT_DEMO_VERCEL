import { Field } from '@sitecore-jss/sitecore-jss-nextjs';
import Head from 'next/head';
import Link from 'next/link';

/**
 * Rendered in case if we have 404 error
 */

interface NotFoundProps {
  fields: {
    Description: Field<string>;
    Link: Field<{
      href: string;
      text: string;
    }>;
    Title: Field<string>;
  };
}

const NotFound = (props: NotFoundProps): JSX.Element => {
  console.log('Not found', props);
  const { Title, Description } = props.fields;
  const mLink = props.fields.Link;

  return (
    <>
      <Head>
        <title>404: NotFound</title>
      </Head>
      <div className="w-full h-[75vh] flex flex-col items-center justify-center gap-[24px] bg-[#c6dcd8]">
        <img src={'/images/not-found.svg'} alt={'Not found'} />
        <div>
          <div className="nf-title">{Title?.value}</div>
          <div className="nf-message">{Description?.value}</div>
        </div>

        <Link
          href={mLink?.value?.href}
          className="button button-green w-fit no-hover"
          rel="Back to Home"
        >
          {mLink?.value?.text}
        </Link>
      </div>
    </>
  );
};

export default NotFound;
