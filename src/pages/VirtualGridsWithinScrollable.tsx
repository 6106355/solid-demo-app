import { LazyColumn } from "@lightningtv/solid/primitives";
import SimplifiedBrowse from "../components/SimplifiedBrowse";
import styles from "../styles";
import { View } from "@lightningtv/solid";

const VirtualGridsWithinScrollablePage = () => {
  const grids = [1, 1, 1, 1, 1, 1];

  return (
    <View clipping style={styles.itemsContainer} y={0}>
      <LazyColumn each={grids} upCount={2}>
        {(_, index) => <SimplifiedBrowse title={index.toString()} autofocus={index === 0} /> }
      </LazyColumn>
    </View>
  );
};

export default VirtualGridsWithinScrollablePage;
