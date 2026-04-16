import { SelectedContainer, SelectedText } from "../App.styled";

export const Choice = ({ sticker }) => {
  if (!sticker) {
    return <SelectedText>Оберіть стікер!</SelectedText>;
  }

  return (
    <SelectedContainer>
      <img src={sticker.img} alt={sticker.label} />
      <SelectedText>{sticker.label}</SelectedText>
    </SelectedContainer>
  );
};
