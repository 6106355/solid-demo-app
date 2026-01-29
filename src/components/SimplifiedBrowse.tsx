import { createMemo, Show } from "solid-js";
import { createInfiniteScroll } from "./pagination";
import { ElementNode, Text } from "@lightningtv/solid";
import { VirtualGrid } from "@lightningtv/solid/primitives";
import { Thumbnail } from "./index";
import browseProvider from "../api/providers/browse";

const SimplifiedBrowse = (props: { title: string; autofocus?: boolean }) => {
  const provider = createMemo(() => {
    return createInfiniteScroll(browseProvider("all"));
  });

  function onEndReached(this: ElementNode) {
    provider().setPage((p) => Math.min(3, p + 1));
  }

  return (
    <Show when={provider().pages().length}>
      <Text skipFocus x={160}>{`Grid ${props.title}`}</Text>
      <VirtualGrid
        y={24}
        x={160}
        id="BrowseGrid"
        scroll="always"
        columns={7}
        gap={50}
        rows={3}
        buffer={1}
        onEndReached={onEndReached}
        onEndReachedThreshold={22}
        width={1620}
        autofocus={props.autofocus}
        each={provider().pages()}
        onFocus={() => console.log(props.title)}
      >
        {(item) => <Thumbnail item={item()} />}
      </VirtualGrid>
    </Show>
  );
};

export default SimplifiedBrowse;
