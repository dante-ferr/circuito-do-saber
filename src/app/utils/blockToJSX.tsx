import { projectId, dataset } from "@/sanity/env";
// @ts-expect-error -- package ships no type declarations
import blocksToHtml from "@sanity/block-content-to-html";
import parse from "html-react-parser";

const h = blocksToHtml.h;
const serializers = {
  types: {
    code: (props: any) =>
      h("pre", { className: props.node.language }, h("code", props.node.code)),
  },
};

export default function blockToJSX(block: any) {
  const htmlBlock = blocksToHtml({
    projectId,
    dataset,
    blocks: block,
    serializers: serializers,
  });

  const blockContent = parse(htmlBlock);
  return blockContent;
}
