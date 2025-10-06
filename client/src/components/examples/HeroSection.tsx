import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onCreateClick={() => console.log('Create running clicked')}
      onBrowseClick={() => console.log('Browse running clicked')}
    />
  );
}
