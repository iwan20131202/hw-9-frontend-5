import { StickerCard } from "../App.styled";

export const Sticker = ({ sticker, onSelect }) => {
  return (
    <StickerCard onClick={() => onSelect(sticker)}>
      <img src={sticker.img} alt={sticker.label} />
    </StickerCard>
  );
};
