from django.urls import reverse
from django.core.management import call_command
from django.test import TestCase
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Crop, Season


# Converts Decimal field to float
def gpd(row):
    return float(row['gold_per_day'])

class RootViewTests(APITestCase):
    url = reverse('api-root')

    def test_lists_endpoints(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        expected_keys = ["crops", "seasons", "quality-chance", "gold-per-day"]
        for key in expected_keys:
            with self.subTest(key=key):
                self.assertIn(key, response.data)


class CropListTests(APITestCase):
    url = reverse('crop-list')

    @classmethod
    def setUpTestData(cls):
        call_command("load_crop_data")

    def test_lists_crops_unfiltered(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['count'], 48)
    
    def test_lists_crops_with_single_season_query(self):
        seasons = [("Spring", 18), ("Summer", 22), ("Fall", 19), ("Winter", 4)]
        
        for season, expected_count in seasons:
            with self.subTest(season=season, expected_count=expected_count):
                query_params = {"season": season}
                response = self.client.get(self.url, query_params)
                self.assertEqual(response.status_code, status.HTTP_200_OK)
                self.assertEqual(response.data['count'], expected_count)

    def test_lists_crops_with_multiple_season_queries(self):
        response = self.client.get(self.url, {"season": ["Summer", "Fall"]})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['count'], 34)

    def test_returns_400_with_invalid_season(self):
        query_params = {"season": "Autumn"}
        error_string = "Provided an invalid season."
        response = self.client.get(self.url, query_params)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(response.data['detail'], error_string)

    def test_returns_400_with_valid_and_invalid_season(self):
        query_params = {"season": ["Summer", "Autumn"]}
        error_string = "Provided an invalid season."
        response = self.client.get(self.url, query_params)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(response.data['detail'], error_string)

    def test_returns_expected_fields(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        expected_keys = ["id", "name", "season", "special_location",
                         "growth_time", "sell_price", "seed_price",
                         "multiharvest", "days_to_regrow", "max_harvest"]

        for key in expected_keys:
            with self.subTest(key=key):
                self.assertIn(key, response.data['results'][0])


class CropDetailTests(APITestCase):

    @classmethod
    def setUpTestData(cls):
        call_command("load_crop_data")

    def test_returns_existing_crop(self):
        pk = Crop.objects.get(name="Carrot").pk
        url = reverse('crop-detail', kwargs={"pk": pk})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['name'], "Carrot")

    def test_returns_404_with_nonexisting_crop(self):
        url = reverse('crop-detail', kwargs={"pk": 9999})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_returns_404_with_nonnumeric_id(self):
        url = '/api/crops/a'
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)


class SeasonTests(APITestCase):

    @classmethod
    def setUpTestData(cls):
        call_command("load_crop_data")

    def test_seasons_load(self):
        url = reverse('season-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['count'], 4)

        seasons = ["Spring", "Summer", "Fall", "Winter"]

        for i in range(len(seasons)):
            with self.subTest(index=i):
                self.assertEqual(response.data['results'][i]['name'], seasons[i])

class QualityChanceTests(APITestCase):
    url = reverse('quality-list')

    @classmethod
    def setUpTestData(cls):
        call_command("load_fertilizer_data")

    def test_total_count(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['count'], 60)

    def test_first_6_no_fert(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        expected = [1.01, 1.03, 1.05, 1.07, 1.09, 1.10]
        results = response.data['results']

        for i, value in enumerate(expected):
            with self.subTest(index=i):
                self.assertAlmostEqual(value, float(results[i]['average_price']), delta=0.01)

    def test_average_price_by_first_6_basic_fert(self):
        query_params = {"offset": "15"}
        response = self.client.get(self.url, query_params)

        expected = [1.04, 1.08, 1.11, 1.14, 1.17, 1.20]
        results = response.data['results']

        for i, value in enumerate(expected):
            with self.subTest(index=i):
                self.assertAlmostEqual(value, float(results[i]['average_price']), delta=0.01)

    def test_first_6_quality_fert(self):
        query_params = {"offset": "30"}
        response = self.client.get(self.url, query_params)

        expected = [1.07, 1.12, 1.17, 1.21, 1.25, 1.28]
        results = response.data['results']

        for i, value in enumerate(expected):
            with self.subTest(index=i):
                self.assertAlmostEqual(value, float(results[i]['average_price']), delta=0.01)

    def test_first_6_deluxe_fert(self):
        query_params = {"offset": "45"}
        response = self.client.get(self.url, query_params)

        expected = [1.32, 1.36, 1.40, 1.44, 1.47, 1.51]
        results = response.data['results']

        for i, value in enumerate(expected):
            with self.subTest(index=i):
                self.assertAlmostEqual(value, float(results[i]['average_price']), delta=0.01)

class GoldPerDayTests(APITestCase):
    url = reverse('gold-per-day')

    @classmethod
    def setUpTestData(cls):
        call_command("load_crop_data")
        call_command("load_fertilizer_data")

    def test_returns_expected_top_5_no_params(self):
        response = self.client.get(self.url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        crop_names = ["Sweet Gem Berry", "Pineapple", "Starfruit", "Strawberry", "Ancient Fruit"]
        for i in range(len(crop_names)):
            with self.subTest(index = i):
                self.assertEqual(response.data['results'][i]['name'], crop_names[i])

    def test_in_order_from_high_to_low(self):
        response = self.client.get(self.url, {"limit": 100})
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        num_crops = response.data['count']
        for i in range(1, num_crops):
            with self.subTest(index=i):
                self.assertGreaterEqual(gpd(response.data['results'][i-1]), 
                                   gpd(response.data['results'][i]))

    def test_farming_level_boundaries(self):
        # upper bound (14) => Sweet Gem Berry (multiplier = 1.25)
        # lower bound (0) => Sweet Gem Berry (multiplier = 1.01)
        bounds = [(14, 114.58), (0, 84.58)]
        for level, value in bounds:
            with self.subTest(level=level, value=value):
                response = self.client.get(self.url, {"farming_level": level})
                self.assertEqual(response.status_code, status.HTTP_200_OK)
                self.assertAlmostEqual(gpd(response.data['results'][0]), value, delta=0.01)

    def test_fertilizer_basic(self):
        response = self.client.get(self.url, {"fertilizer": "Basic"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        sweet_gem = response.data['results'][0]
        self.assertEqual(sweet_gem['name'], "Sweet Gem Berry")
        self.assertAlmostEqual(gpd(sweet_gem), 88.33, delta=0.01)

    def test_fertilizer_quality(self):
        response = self.client.get(self.url, {"fertilizer": "Quality"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        pineapple = response.data['results'][1]
        self.assertEqual(pineapple['name'], "Pineapple")
        self.assertAlmostEqual(gpd(pineapple), 34.39, delta=0.01)
       
    def test_fertilizer_deluxe(self):
        response = self.client.get(self.url, {"fertilizer": "Deluxe"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        starfruit = response.data['results'][1]
        self.assertEqual(starfruit['name'], "Starfruit")
        self.assertAlmostEqual(gpd(starfruit), 45.38, delta=0.01)

    def test_combined_query_params(self):
        query_params = {"fertilizer": "Basic", "farming_level": 4}
        response = self.client.get(self.url, query_params)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

        sweet_gem = response.data['results'][0]
        self.assertEqual(sweet_gem['name'], "Sweet Gem Berry")
        self.assertAlmostEqual(gpd(sweet_gem), 104.58, delta=0.01)

    def test_out_of_range_farming_level(self):
        bounds = [15, -1]

        for bound in bounds:
            with self.subTest(bound=bound):
                response = self.client.get(self.url, {"farming_level": bound})
                self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_nonnumeric_farming_level(self):
        url = '/api/gold-per-day/?farming_level=abc'
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_invalid_fertilizer(self):
        response = self.client.get(self.url, {"fertilizer": "Ultra"})
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)


class CropQuerysetTests(TestCase):

    @classmethod
    def setUpTestData(cls):
        fall = Season.objects.create(name="Fall")
        model_attrs = {
            "name": "Grape",
            "special_location": "None",
            "growth_time": 10,
            "sell_price": 80,
            "seed_price": 60,
            "multiharvest": True,
            "days_to_regrow": 3
        }
        grape = Crop.objects.create(**model_attrs)
        grape.season.set([fall])

    def test_gold_per_day(self):
        crop = Crop.objects.with_gold_per_day().get(name="Grape")
        self.assertAlmostEqual(float(crop.gold_per_day), 17.86, delta=0.01)

    def test_gold_per_day_with_multiplier(self):
        crop = Crop.objects.with_gold_per_day(price_multiplier=1.01).get(name="Grape")
        self.assertAlmostEqual(float(crop.gold_per_day), 18.06, delta=0.01)
