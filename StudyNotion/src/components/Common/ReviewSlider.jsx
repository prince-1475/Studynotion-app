import React, { useEffect, useState } from "react";
import ReactStars from "react-rating-stars-component";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";

import "../../App.css";

import { FaStar } from "react-icons/fa";

import { apiConnector } from "../../services/apiConnector";
import { ratingsEndpoints } from "../../services/apis";

function ReviewSlider() {
  const [reviews, setReviews] = useState([]);

  const truncateWords = 15;

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await apiConnector(
          "GET",
          ratingsEndpoints.REVIEWS_DETAILS_API
        );

        if (response?.data?.success) {
          setReviews(response.data.data || []);
        }
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };

    fetchReviews();
  }, []);

  return (
    <div className="w-full min-w-0 text-white">
      <div className="mx-auto my-[50px] w-full max-w-maxContentTab px-4 lg:max-w-maxContent">

        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          loop={reviews.length > 4}
          freeMode={false}
          autoplay={
            reviews.length > 1
              ? {
                delay: 2500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
              : false
          }
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 25,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 25,
            },
          }}
          modules={[FreeMode, Autoplay]}
          className="review-swiper w-full"
        >
          {reviews.map((review, i) => {
            const reviewText = review?.review || "";

            const truncatedReview =
              reviewText.split(" ").length > truncateWords
                ? `${reviewText
                  .split(" ")
                  .slice(0, truncateWords)
                  .join(" ")} ...`
                : reviewText;

            return (
              <SwiperSlide key={review._id || i} className="h-auto">
                <div className="flex h-full min-w-0 flex-col gap-3 rounded-xl bg-richblack-800 p-4 text-[14px] text-richblack-25">

                  {/* User Information */}
                  <div className="flex items-center gap-3">
                    <img
                      src={
                        review?.user?.image ||
                        `https://api.dicebear.com/5.x/initials/svg?seed=${review?.user?.firstName || "User"} ${review?.user?.lastName || ""}`
                      }
                      alt="User"
                      className="h-10 w-10 shrink-0 rounded-full object-cover"
                    />

                    <div className="min-w-0">
                      <h1 className="truncate font-semibold text-richblack-5">
                        {review?.user?.firstName}{" "}
                        {review?.user?.lastName}
                      </h1>

                      <h2 className="truncate text-[12px] font-medium text-richblack-400">
                        {review?.course?.courseName}
                      </h2>
                    </div>
                  </div>

                  {/* Review */}
                  <p className="min-h-[60px] break-words font-medium text-richblack-25">
                    {truncatedReview}
                  </p>

                  {/* Rating */}
                  <div className="mt-auto flex items-center gap-2">
                    <h3 className="font-semibold text-yellow-100">
                      {Number(review?.rating || 0).toFixed(1)}
                    </h3>

                    <ReactStars
                      count={5}
                      value={Number(review?.rating || 0)}
                      size={20}
                      edit={false}
                      activeColor="#ffd700"
                      emptyIcon={<FaStar />}
                      fullIcon={<FaStar />}
                    />
                  </div>

                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

      </div>
    </div>
  );
}

export default ReviewSlider;
