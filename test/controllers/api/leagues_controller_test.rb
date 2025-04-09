require "test_helper"

class Api::LeaguesControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    get api_leagues_index_url
    assert_response :success
  end

  test "should get show" do
    get api_leagues_show_url
    assert_response :success
  end
end
