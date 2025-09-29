import Text from './Text';

// Yläpalkin linkkien tyyli
const AppBarLink = ({ children }) => {
  return (
    <Text fontSize="heading" fontWeight="bold" color="textTertiary">
      {children}
    </Text>
  );
};

export default AppBarLink;
