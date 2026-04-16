import styled from "styled-components";

export const Container = styled.div`
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  font-family: sans-serif;
`;

export const List = styled.ul`
  display: flex;
  gap: 20px;
  list-style: none;
  padding: 0;
  flex-wrap: wrap;
  justify-content: center;
`;

export const StickerCard = styled.li`
  cursor: pointer;
  border: 2px solid #eee;
  border-radius: 12px;
  padding: 10px;
  transition:
    transform 0.2s,
    border-color 0.2s;

  &:hover {
    transform: scale(1.05);
    border-color: #007bff;
  }

  img {
    width: 120px;
    height: 120px;
    display: block;
  }
`;

export const SelectedText = styled.h1`
  font-size: 2rem;
  color: #333;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  min-width: 300px;
  text-align: center;
`;
export const SelectedContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px;
  background-color: #fff;
  border: 3px dashed #007bff;
  border-radius: 20px;

  img {
    width: 150px;
    height: 150px;
  }
`;
