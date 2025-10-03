import tourImg01 from "../images/tour-img01.jpg";
import tourImg02 from "../images/tour-img02.jpg";
import tourImg03 from "../images/tour-img03.jpg";
import tourImg04 from "../images/tour-img04.jpg";
import tourImg05 from "../images/tour-img05.jpg";
import tourImg06 from "../images/tour-img06.jpg";
import tourImg07 from "../images/tour-img07.jpg";

const tours = [
  {
    id: "01",
    title: "pangong Lake",
    city: "Leh Ladakh",
    distance: 300,
    address: "Jammu and Kashmir",
    price: 10000,
    maxGroupSize: 10,
    desc: "this is the description",
    reviews: [
      {
        name: "Jigyasa Rajput",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg01,
    featured: true,
  },
  {
    id: "02",
    title: "Hawa Mahal, Jaipur",
    city: "Jaipur",
    distance: 400,
    address: "Jaipur,Rajasthan",
    price: 99,
    maxGroupSize: 8,
    desc: "this is the description",
    reviews: [
      {
        name: "Ajay Yadav",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg02,
    featured: true,
  },
  {
    id: "03",
    title: "Gulmarg",
    city: "Baramula, Jammu and Kashmir",
    distance: 500,
    address: "Baramula, Jammu and Kashmir",
    price: 99,
    maxGroupSize: 8,
    desc: "this is the description",
    reviews: [
      {
        name: "Ziya Akhbar",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg03,
    featured: true,
  },
  {
    id: "04",
    title: "Red Fort, Delhi",
    city: "Delhi",
    distance: 500,
    address: "Delhi",
    price: 99,
    maxGroupSize: 8,
    desc: "this is the description",
    reviews: [
      {
        name: "Malti Singh",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg04,
    featured: true,
  },
  {
    id: "05",
    title: "Taj Mahal, Agra",
    city: "Agra",
    distance: 500,
    address: "Agra",
    price: 99,
    maxGroupSize: 8,
    desc: "this is the description",
    reviews: [
      {
        name: "Dev Mishra",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg05,
    featured: false,
  },
  {
    id: "06",
    title: "Golden Temple, Punjab",
    city: "Amritsar",
    distance: 500,
    address: "Amritsar,Punjab",
    price: 99,
    maxGroupSize: 8,
    desc: "this is the description",
    reviews: [
      {
        name: "Anandi Shukla",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg06,
    featured: false,
  },
  {
    id: "07",
    title: "Backwaters,Kerla",
    city: "Kochi",
    distance: 500,
    address: "Kochi, Kerla",
    price: 99,
    maxGroupSize: 8,
    desc: "this is the description",
    reviews: [
      {
        name: "Aditi Asha",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg07,
    featured: false,
  },
  {
    id: "08",
    title: "Dawki River, Meghalaya",
    city: "Shillong",
    distance: 500,
    address: "Shillong, Meghalaya",
    price: 99,
    maxGroupSize: 8,
    desc: "this is the description",
    reviews: [
      {
        name: "Amrit Srivastava",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg03,
    featured: false,
  },
  {
    id: "09",
    title: "Candolim Beach, Goa",
    city: "Candolim",
    distance: 500,
    address: "Candolim, Goa",
    price: 99,
    maxGroupSize: 8,
    desc: "this is the description",
    reviews: [
      {
        name: "Aman Srivastava",
        rating: 4.6,
      },
    ],
    avgRating: 4.5,
    photo: tourImg03,
    featured: false,
  },
];

export default tours;
