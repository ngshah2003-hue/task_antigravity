import BeatLoader from 'react-spinners/BeatLoader';

interface LoaderProps {
  loading: boolean;
}

const Loader = ({ loading }: LoaderProps) => (
  <BeatLoader
    color="#FF7878"
    loading={loading}
    size={20}
    aria-label="Loading Spinner"
    data-testid="loader"
  />
);

export default Loader;
