import Layout from '@/components/Layout';
import { PersonJsonLd } from '@/components/JsonLd';
import Hero from '@/components/Sections/Hero';
import Work from '@/components/Sections/Work';
import Lab from '@/components/Sections/Lab';
import Thread from '@/components/Sections/Thread';
import Experience from '@/components/Sections/Experience';
import About from '@/components/Sections/About';

export default function Home() {
  return (
    <>
      <PersonJsonLd locale="en" />
      <Layout>
        <Hero />
        <Work />
        <Lab />
        <Thread />
        <Experience />
        <About />
      </Layout>
    </>
  );
}
