require "test_helper"

class Api::ClubsControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    get api_clubs_index_url
    assert_response :success
  end

  test "should get show" do
    get api_clubs_show_url
    assert_response :success
  end
end
