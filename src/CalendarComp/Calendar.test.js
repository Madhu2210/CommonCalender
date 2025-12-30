import { render, screen } from "@testing-library/react";
import Calendar from "./Calendar";

test("renders correct month and year", () => {
  render(<Calendar date={new Date("2022-10-03")} />);

  expect(screen.getByText("October 2022")).toBeInTheDocument();
});


test("highlights the selected date", () => {
  render(<Calendar date={new Date("2020-03-23")} />);

  const selectedDay = screen.getByText("23");
  expect(selectedDay).toHaveClass("selected");
});

test("renders days of the week", () => {
  render(<Calendar date={new Date()} />);

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  days.forEach((day) => {
    expect(screen.getByText(day)).toBeInTheDocument();
  });
});

test("renders correct number of days for October 2022", () => {
  render(<Calendar date={new Date("2022-10-03")} />);

  for (let day = 1; day <= 31; day++) {
    expect(screen.getByText(String(day))).toBeInTheDocument();
  }
});